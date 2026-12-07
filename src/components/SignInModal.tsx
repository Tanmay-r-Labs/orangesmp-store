import { useEffect, useState } from 'react';
import { X, MessageSquare, UserCheck, AlertCircle, Smartphone, Monitor } from 'lucide-react';
import { SERVER_INFO } from '../config/serverConfig';
import { getMinecraftAvatarUrl, isValidMinecraftIgn } from '../utils/mcAvatar';

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  playerIgn: string;
  discordTag: string;
  onSaveAccount: (ign: string, discordTag: string) => void;
}

export function SignInModal({
  open,
  onClose,
  playerIgn,
  discordTag,
  onSaveAccount,
}: SignInModalProps) {
  const [ignDraft, setIgnDraft] = useState(playerIgn);
  const [discordDraft, setDiscordDraft] = useState(discordTag);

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

  const trimmedIgn = ignDraft.trim();
  const validIgn = trimmedIgn === '' || isValidMinecraftIgn(trimmedIgn);
  const avatarKey = isValidMinecraftIgn(trimmedIgn) ? trimmedIgn : '';
  const isBedrock = trimmedIgn.startsWith('.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidMinecraftIgn(trimmedIgn)) return;
    onSaveAccount(trimmedIgn, discordDraft.trim());
    onClose();
  };

  return (
    <div
      className="backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Sign in with Minecraft and Discord"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={getMinecraftAvatarUrl(avatarKey, 48)}
              onError={(e) => {
                e.currentTarget.src = '/images/logo.webp';
              }}
              alt="Account avatar"
              className="pixelated"
              style={{ width: 40, height: 40, borderRadius: 8, background: '#0a0c12' }}
            />
            <div>
              <h2 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
                Store Sign In
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Link your Minecraft IGN &amp; Discord for instant Tebex delivery.
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-voxel btn-voxel-secondary"
            style={{ padding: '7px' }}
            onClick={onClose}
            aria-label="Close sign in modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label
              htmlFor="signin-ign"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                marginBottom: 6,
              }}
            >
              <UserCheck size={14} color="var(--citrus-300)" />
              <span>Minecraft Username (prefix `.` for Bedrock)</span>
            </label>
            <input
              id="signin-ign"
              type="text"
              value={ignDraft}
              onChange={(e) => setIgnDraft(e.target.value)}
              placeholder="e.g. Notch or .YourGamertag"
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '9px',
                background: '#0a0c12',
                border: `1px solid ${validIgn ? 'var(--border-medium)' : 'var(--danger-500)'}`,
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
              }}
            />

            {/* Bedrock & Java Helper */}
            <div
              style={{
                marginTop: 8,
                padding: '9px 11px',
                borderRadius: '9px',
                background: '#0f121b',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  {isBedrock ? <Smartphone size={13} color="#7cd4ff" /> : <Monitor size={13} color="var(--citrus-300)" />}
                  <span>
                    <strong>Bedrock / Pocket / Console:</strong> Always include the leading dot (e.g.{' '}
                    <code className="font-mono" style={{ color: 'var(--citrus-200)' }}>.YourGamertag</code>).
                  </span>
                </span>
                {!trimmedIgn.startsWith('.') && (
                  <button
                    type="button"
                    onClick={() => setIgnDraft(trimmedIgn ? `.${trimmedIgn}` : '.YourGamertag')}
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      border: '1px solid rgba(124, 212, 255, 0.4)',
                      background: 'rgba(124, 212, 255, 0.12)',
                      color: '#7cd4ff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Add Bedrock . prefix
                  </button>
                )}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>
                Example Java: <code className="font-mono">M4xwell0901</code> · Example Bedrock:{' '}
                <code className="font-mono">.YourGamertag</code> (no spaces; 3–16 chars).
              </div>
            </div>

            {!validIgn && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  color: 'var(--danger-500)',
                  fontSize: '0.76rem',
                  marginTop: 5,
                }}
              >
                <AlertCircle size={13} />
                <span>Enter 3–16 alphanumeric/underscore characters (optional `.` prefix).</span>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="signin-discord"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                marginBottom: 6,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MessageSquare size={14} color="var(--citrus-400)" />
                <span>Discord Username (for customer role sync)</span>
              </span>
              <a
                href={SERVER_INFO.discordUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.76rem', color: 'var(--citrus-300)' }}
              >
                Join {SERVER_INFO.discordHandle} ↗
              </a>
            </label>
            <input
              id="signin-discord"
              type="text"
              value={discordDraft}
              onChange={(e) => setDiscordDraft(e.target.value)}
              placeholder="Optional (e.g. kystua)"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '9px',
                background: '#0a0c12',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="submit"
              disabled={!isValidMinecraftIgn(trimmedIgn)}
              className="btn-voxel btn-voxel-primary"
              style={{ flex: 1 }}
            >
              Continue to Store
            </button>
            {playerIgn && (
              <button
                type="button"
                className="btn-voxel btn-voxel-secondary"
                onClick={() => {
                  onSaveAccount('', '');
                  onClose();
                }}
              >
                Sign out
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
