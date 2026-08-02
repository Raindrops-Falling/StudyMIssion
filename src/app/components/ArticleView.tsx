import React from 'react';
import articles from './articles-data';
import { DottedGlowBackground } from '../../components/ui/dotted-glow-background';

function renderInlineText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g).filter(Boolean);

  return (
    <>
      {parts.map((part, index) => {
        const boldMatch = part.match(/^\*\*(.+)\*\*$/);
        if (boldMatch) {
          return <strong key={index}>{boldMatch[1]}</strong>;
        }

        const linkMatch = part.match(/^\[(.+)\]\((.+)\)$/);
        if (linkMatch) {
          return (
            <a key={index} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" style={{ color: '#8b5e3c', textDecoration: 'underline' }}>
              {linkMatch[1]}
            </a>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function ArticleView({ id }: { id: number | null }) {
  const article = articles.find(a => a.id === id) || null;

  if (!article) {
    return (
      <section style={{ padding: 40 }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p>Article not found.</p>
        </div>
      </section>
    );
  }

  return (
    <section style={{ padding: '36px 20px', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.08 }}>
        <DottedGlowBackground gap={18} radius={2.2} color="rgba(28,26,21,0.5)" glowColor="rgba(150,110,60,0.06)" />
      </div>

      <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h1 style={{ margin: 0, fontSize: 32, lineHeight: 1.2, textAlign: 'left', flex: 1 }}>{article.title}</h1>
        </div>
        <div style={{ color: '#4b4a45', fontSize: 18, lineHeight: 1.75, textAlign: 'left' }}>
          {article.content.map((block, idx) => {
            if (block.type === 'heading') return <h2 key={idx} style={{ marginTop: 24, marginBottom: 8, textAlign: 'left', fontSize: 22, color: '#1c1a15' }}>{renderInlineText(block.text)}</h2>;
            if (block.type === 'image') return <img key={idx} src={(block as any).src} alt={(block as any).alt || ''} style={{ width: '100%', borderRadius: 8, margin: '20px 0' }} />;
            if (block.type === 'quote') return <blockquote key={idx} style={{ margin: '20px 0', paddingLeft: 14, borderLeft: '4px solid #c8b18f', textAlign: 'left', fontStyle: 'italic' }}>{renderInlineText(block.text)}</blockquote>;
            return <p key={idx} style={{ margin: '12px 0' }}>{renderInlineText(block.text)}</p>;
          })}
        </div>
      </div>
    </section>
  );
}

export default ArticleView;
