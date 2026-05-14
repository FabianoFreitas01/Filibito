<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="sitemap xhtml">

<xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

<xsl:template match="/">
<html lang="pt">
<head>
  <title>Sitemap — FileBito</title>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="robots" content="noindex, follow"/>
  <style>
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f4f6f9;color:#1a1a2e;min-height:100vh}
    header{background:#fff;border-bottom:1px solid #e2e8f0;padding:1.25rem 2rem;display:flex;align-items:center;gap:1rem}
    header a{text-decoration:none;color:#6366f1;font-weight:800;font-size:1.3rem;letter-spacing:-0.5px}
    header span{color:#94a3b8;font-size:0.9rem}
    .container{max-width:1100px;margin:2rem auto;padding:0 1.5rem}
    .stats{display:flex;gap:1rem;margin-bottom:1.5rem;flex-wrap:wrap}
    .stat-card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:1rem 1.5rem;flex:1;min-width:160px}
    .stat-card .num{font-size:1.8rem;font-weight:800;color:#6366f1}
    .stat-card .lbl{font-size:0.78rem;color:#64748b;margin-top:0.2rem}
    .section-title{font-size:0.7rem;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;padding:1rem 1.25rem 0.5rem;border-top:1px solid #e2e8f0;margin-top:0.5rem}
    .section-title:first-child{border-top:none;margin-top:0}
    table{width:100%;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.07);border:1px solid #e2e8f0;border-collapse:collapse}
    thead tr{background:#f8fafc}
    th{padding:0.75rem 1.25rem;font-size:0.75rem;font-weight:600;color:#64748b;text-align:left;border-bottom:1px solid #e2e8f0;white-space:nowrap}
    td{padding:0.65rem 1.25rem;font-size:0.82rem;border-bottom:1px solid #f1f5f9;vertical-align:middle}
    tr:last-child td{border-bottom:none}
    tr:hover td{background:#f8fafc}
    a.url-link{color:#6366f1;text-decoration:none;font-weight:500;word-break:break-all}
    a.url-link:hover{text-decoration:underline}
    .badge{display:inline-flex;align-items:center;padding:0.2rem 0.55rem;border-radius:6px;font-size:0.68rem;font-weight:700;white-space:nowrap}
    .p10{background:#dcfce7;color:#166534}
    .p09{background:#dbeafe;color:#1e40af}
    .p08{background:#ede9fe;color:#5b21b6}
    .p07{background:#fef3c7;color:#92400e}
    .p06{background:#fee2e2;color:#991b1b}
    .p05{background:#f1f5f9;color:#475569}
    .freq{color:#94a3b8;font-size:0.75rem}
    .date{color:#94a3b8;font-size:0.75rem;white-space:nowrap}
  </style>
</head>
<body>
<header>
  <a href="/">🔧 FileBito</a>
  <span>/ Sitemap XML</span>
</header>
<div class="container">

  <!-- Stats -->
  <div class="stats">
    <div class="stat-card">
      <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></div>
      <div class="lbl">URLs indexadas</div>
    </div>
    <div class="stat-card">
      <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url[sitemap:priority='1.0' or sitemap:priority='0.9'])"/></div>
      <div class="lbl">Páginas principais</div>
    </div>
    <div class="stat-card">
      <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url[sitemap:priority='0.8'])"/></div>
      <div class="lbl">Ferramentas (PT)</div>
    </div>
    <div class="stat-card">
      <div class="num"><xsl:value-of select="count(sitemap:urlset/sitemap:url[sitemap:priority &lt; '0.8'])"/></div>
      <div class="lbl">Páginas outros idiomas</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>URL</th>
        <th>Prioridade</th>
        <th>Frequência</th>
        <th>Atualizado</th>
      </tr>
    </thead>
    <tbody>
      <xsl:for-each select="sitemap:urlset/sitemap:url">
        <xsl:variable name="pclass">
          <xsl:choose>
            <xsl:when test="sitemap:priority='1.0'">p10</xsl:when>
            <xsl:when test="sitemap:priority='0.9'">p09</xsl:when>
            <xsl:when test="sitemap:priority='0.8'">p08</xsl:when>
            <xsl:when test="sitemap:priority='0.7'">p07</xsl:when>
            <xsl:when test="sitemap:priority='0.6'">p06</xsl:when>
            <xsl:otherwise>p05</xsl:otherwise>
          </xsl:choose>
        </xsl:variable>
        <tr>
          <td style="color:#94a3b8;font-size:0.72rem"><xsl:value-of select="position()"/></td>
          <td><a class="url-link" href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
          <td><span class="badge {$pclass}"><xsl:value-of select="sitemap:priority"/></span></td>
          <td><span class="freq"><xsl:value-of select="sitemap:changefreq"/></span></td>
          <td><span class="date"><xsl:value-of select="sitemap:lastmod"/></span></td>
        </tr>
      </xsl:for-each>
    </tbody>
  </table>
</div>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
