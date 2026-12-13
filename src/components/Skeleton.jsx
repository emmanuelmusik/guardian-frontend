import React from 'react';

// Placeholder shapes shown while a list loads. They match the footprint of
// the real cards/rows, so the page doesn't jump when the content arrives,
// and they shimmer (see .gd-skeleton in tokens.css) so it reads as
// "loading" rather than "broken".

function Block({ width = '100%', height = 12, radius, style }) {
  return <div className="gd-skeleton" aria-hidden="true" style={{ width, height, borderRadius: radius, ...style }} />;
}

// Same shell as a journal entry card.
function SkeletonCard() {
  return (
    <div style={styles.card}>
      <Block width={96} height={11} style={{ marginBottom: 14 }} />
      <Block width="62%" height={18} style={{ marginBottom: 12 }} />
      <Block height={12} style={{ marginBottom: 8 }} />
      <Block width="88%" height={12} style={{ marginBottom: 8 }} />
      <Block width="54%" height={12} />
    </div>
  );
}

// Same shell as a conversation / community row: avatar + two lines.
function SkeletonRow() {
  return (
    <div style={styles.row}>
      <Block width={44} height={44} radius="50%" style={{ flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <Block width="40%" height={13} style={{ marginBottom: 9 }} />
        <Block width="72%" height={11} />
      </div>
    </div>
  );
}

export default function SkeletonList({ count = 3, variant = 'card' }) {
  const Item = variant === 'row' ? SkeletonRow : SkeletonCard;
  return (
    <div role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <Item key={i} />
      ))}
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--gd-surface)',
    border: '1px solid var(--gd-line)',
    borderRadius: 'var(--gd-radius)',
    padding: 18,
    marginBottom: 14,
    boxShadow: 'var(--gd-shadow-card)',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    background: 'var(--gd-surface)',
    border: '1px solid var(--gd-line)',
    borderRadius: 'var(--gd-radius)',
    padding: 14,
    marginBottom: 10,
    boxShadow: 'var(--gd-shadow-card)',
  },
};
