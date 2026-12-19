import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Vite dev-server plugin so Boss approval/revision clicks in the 3D Office UI
 * persist directly back to public/laporan.json for Antigravity agents to read.
 */
function laporanApiPlugin() {
  const laporanPath = path.resolve(process.cwd(), 'public/laporan.json');

  return {
    name: 'whm-laporan-api',
    configureServer(server) {
      server.middlewares.use('/api/approval', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          try {
            const { agentId, decision, note } = JSON.parse(body || '{}');
            const raw = fs.readFileSync(laporanPath, 'utf-8');
            const data = JSON.parse(raw);

            const now = new Date();
            const timeLabel =
              now.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
                timeZone: 'Asia/Jakarta'
              }) + ' WIB';

            const agent = (data.agents || []).find((a) => a.id === agentId);
            if (agent) {
              agent.needs_approval = false;
              agent.approval_prompt = '';
              if (decision === 'approve') {
                agent.status = 'done';
                agent.bubble_text = note
                  ? `Disetujui Bos: "${note}". Tim langsung mengeksekusi langkah berikutnya!`
                  : 'Keputusan Bos disetujui! Tim langsung mengeksekusi outbound Batch 2.';
              } else {
                agent.status = 'working';
                agent.bubble_text = note
                  ? `Revisi dari Bos: "${note}". Sedang menyesuaikan rencana tim.`
                  : 'Menerima catatan revisi dari Bos. Sedang menyesuaikan paket & pesan penawaran.';
              }

              // Update matching mission if Budi / waiting_approval
              const mission = (data.missions || []).find(
                (m) => m.pic.toLowerCase() === agent.name.toLowerCase() && m.status === 'waiting_approval'
              );
              if (mission) {
                mission.status = decision === 'approve' ? 'done' : 'working';
                mission.progress = decision === 'approve' ? 100 : 75;
              }

              data.activity_log = data.activity_log || [];
              data.activity_log.unshift({
                time: timeLabel,
                agent: 'Bos',
                action: decision === 'approve' ? `Setujui (${agent.name})` : `Revisi (${agent.name})`,
                detail:
                  note ||
                  (decision === 'approve'
                    ? `Menyetujui usulan ${agent.name} untuk lanjut eksekusi.`
                    : `Meminta revisi kepada ${agent.name} sebelum pengiriman.`)
              });
              data.updated_at = now.toISOString();

              fs.writeFileSync(laporanPath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
            }

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true, data }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: String(err) }));
          }
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [laporanApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173
  }
});
