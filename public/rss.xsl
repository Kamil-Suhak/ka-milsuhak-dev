<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title><xsl:value-of select="/rss/channel/title" /> — RSS Feed</title>
        <style>
          :root { color-scheme: dark; }
          body {
            margin: 0;
            background: #141418;
            color: #d5d6db;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            line-height: 1.65;
            padding: 3rem 1.5rem;
          }
          main { max-width: 42rem; margin: 0 auto; }
          header { border-bottom: 1px solid rgba(70, 67, 73, 0.55); padding-bottom: 1.5rem; }
          h1 { margin: 0; font-size: 1.75rem; letter-spacing: -0.025em; }
          .desc { color: #8c8b94; margin: 0.6rem 0 0; font-size: 0.95rem; }
          .note {
            margin-top: 1rem;
            padding: 0.75rem 1rem;
            background: #1b1a20;
            border: 1px solid rgba(70, 67, 73, 0.6);
            border-radius: 6px;
            font-size: 0.82rem;
            color: #8c8b94;
          }
          .note a { color: #d5d6db; text-decoration: none; border-bottom: 1px solid #707587; }
          article { border-bottom: 1px solid rgba(70, 67, 73, 0.45); padding: 1.5rem 0; }
          article h2 { margin: 0; font-size: 1.1rem; font-weight: 600; }
          article h2 a { color: #d5d6db; text-decoration: none; }
          article h2 a:hover { color: #ffffff; }
          .meta {
            margin: 0.35rem 0 0;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.75rem;
            color: #707587;
          }
          .summary { margin: 0.6rem 0 0; color: #8c8b94; font-size: 0.92rem; }
        </style>
      </head>
      <body>
        <main>
          <header>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="desc"><xsl:value-of select="/rss/channel/description" /></p>
            <p class="note">
              This is an RSS 2.0 feed. Copy the URL into your feed reader, or return to <a href="/blog">exit code 0.5</a>.
            </p>
          </header>
          <xsl:for-each select="/rss/channel/item">
            <article>
              <h2>
                <a href="{link}"><xsl:value-of select="title" /></a>
              </h2>
              <p class="meta">
                <xsl:value-of select="category" /> · <xsl:value-of select="pubDate" />
              </p>
              <p class="summary"><xsl:value-of select="description" /></p>
            </article>
          </xsl:for-each>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
