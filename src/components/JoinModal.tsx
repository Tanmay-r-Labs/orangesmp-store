import { useEffect, useState } from 'react';
import { X, Copy, Check, Monitor, Smartphone } from 'lucide-react';
import { SERVER_INFO } from '../config/serverConfig';

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
  onCopyIp: (value?: string) => void;
}

export function JoinModal({ open, onClose, onCopyIp }: JoinModalProps) {
  const [edition, setEdition] = useState<'java' | 'bedrock'>('java');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyField = (val: string, key: string) => {
    onCopyIp(val);
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <div className="backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="How to join OrangeSMP">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
          }}
        >
          <div>
            <span className="pixel-tag" style={{ marginBottom: 6 }}>
              Connection Guide · {SERVER_INFO.supportedVersions}
            </span>
            <h2 className="font-display" style={{ margin: '6px 0 0', fontSize: '1.5rem' }}>
              Join {SERVER_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            className="btn-voxel btn-voxel-secondary"
            style={{ padding: '8px' }}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button
            type="button"
            className={`btn-voxel ${edition === 'java' ? 'btn-voxel-primary' : 'btn-voxel-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => setEdition('java')}
          >
            <Monitor size={17} />
            <span>Java Edition</span>
          </button>
          <button
            type="button"
            className={`btn-voxel ${edition === 'bedrock' ? 'btn-voxel-primary' : 'btn-voxel-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => setEdition('bedrock')}
          >
            <Smartphone size={17} />
            <span>Bedrock / Mobile</span>
          </button>
        </div>

        {edition === 'java' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                padding: '14px 16px',
                borderRadius: '12px',
                background: 'rgba(255, 107, 0, 0.08)',
                border: '1px solid var(--border-medium)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Server Address (Java {SERVER_INFO.supportedVersions})
                </div>
                <div className="font-mono" style={{ fontSize: '1.08rem', color: 'var(--citrus-200)', fontWeight: 700 }}>
                  {SERVER_INFO.ip}
                </div>
              </div>
              <button
                type="button"
                className="btn-voxel btn-voxel-leaf"
                style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                onClick={() => copyField(SERVER_INFO.ip, 'java-ip')}
              >
                {copiedField === 'java-ip' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedField === 'java-ip' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <ol style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              <li>Open <strong>Minecraft Java Edition</strong> ({SERVER_INFO.supportedVersions}).</li>
              <li>Click <strong>Multiplayer</strong> → <strong>Add Server</strong>.</li>
              <li>Paste <code className="font-mono">{SERVER_INFO.ip}</code> into Server Address and hit <strong>Done</strong>.</li>
              <li>Double-click OrangeSMP to join and play LifeSteal SMP.</li>
            </ol>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="two-col-grid" style={{ gap: '12px' }}>
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255, 107, 0, 0.08)',
                  border: '1px solid var(--border-medium)',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Server Address</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: 4 }}>
                  <span className="font-mono" style={{ fontWeight: 700, color: 'var(--citrus-200)', overflowWrap: 'anywhere' }}>
                    {SERVER_INFO.bedrockIp}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyField(SERVER_INFO.bedrockIp, 'bed-ip')}
                    style={{
                      background: 'rgba(56, 209, 23, 0.14)',
                      border: '1px solid rgba(92, 230, 58, 0.35)',
                      borderRadius: '6px',
                      padding: '4px 7px',
                      color: 'var(--leaf-400)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                    aria-label="Copy Bedrock IP"
                  >
                    {copiedField === 'bed-ip' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'bed-ip' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255, 107, 0, 0.08)',
                  border: '1px solid var(--border-medium)',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Port</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: 4 }}>
                  <span className="font-mono" style={{ fontWeight: 700, color: 'var(--citrus-200)' }}>
                    {SERVER_INFO.bedrockPort}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyField(SERVER_INFO.bedrockPort, 'bed-port')}
                    style={{
                      background: 'rgba(56, 209, 23, 0.14)',
                      border: '1px solid rgba(92, 230, 58, 0.35)',
                      borderRadius: '6px',
                      padding: '4px 7px',
                      color: 'var(--leaf-400)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                    aria-label="Copy Bedrock Port"
                  >
                    {copiedField === 'bed-port' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === 'bed-port' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <ol style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              <li>Launch <strong>Minecraft Bedrock</strong> (Windows, iOS, Android, or Console).</li>
              <li>Go to <strong>Play</strong> → <strong>Servers</strong> → <strong>Add Server</strong>.</li>
              <li>
                Enter <code className="font-mono">{SERVER_INFO.bedrockIp}</code> and Port{' '}
                <code className="font-mono">{SERVER_INFO.bedrockPort}</code>.
              </li>
              <li>
                When signing into the Store, prefix your Bedrock gamertag with a dot (e.g.,{' '}
                <code className="font-mono">.YourGamertag</code>).
              </li>
              <li>On Console, use BedrockTogether or DNS friend-join if custom servers are hidden.</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
