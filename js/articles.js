// FileBito SEO Articles — PT+EN

function appendMergePdfArticle(container) {
  var ART_I18N = {
    'pt': {
      'h1': 'Como juntar PDF online e grátis — sem instalar nada',
      'lead': 'Precisa unir dois contratos, reunir um relatório espalhado em vários arquivos ou montar um portfólio único? Esta ferramenta combina quantos PDFs você quiser em um único documento em segundos — direto no navegador, sem upload para servidores externos e sem criar conta em lugar nenhum.',
      'breadcrumb_cat': 'Ferramentas PDF',
      'breadcrumb_cur': 'Juntar PDF online grátis',
      'badge_free': '100% grátis',
      'badge_noreg': 'Sem cadastro',
      'badge_local': 'Processado no navegador',
      'badge_priv': 'Arquivos nunca saem do dispositivo',
      'how_label': 'Como funciona — 3 passos simples',
      'step1_lbl': 'Adicione os PDFs',
      'step1_sub': 'Clique ou arraste para a área de upload acima',
      'step2_lbl': 'Ordene como quiser',
      'step2_sub': 'Arraste os cards para definir a sequência',
      'step3_lbl': 'Baixe o PDF unificado',
      'step3_sub': 'Um clique — pronto para usar imediatamente',
      'stat1_v': 'Ilimitado',
      'stat1_l': 'arquivos por operação',
      'stat2_v': '&lt; 3s',
      'stat2_l': 'tempo médio de processamento',
      'stat3_v': '0 KB',
      'stat3_l': 'enviados para servidores',
      'stat4_v': 'PDF 1.7',
      'stat4_l': 'compatibilidade máxima',
      'seo_h2': 'O que é juntar PDF e quando você realmente precisa disso',
      'seo_p1': 'Juntar PDFs significa unir dois ou mais arquivos separados em um único documento coeso. Parece simples, mas a necessidade aparece em situações bem específicas do dia a dia: o escritório pede um contrato junto com o RG e comprovante de residência em um único arquivo; você precisa entregar um relatório mensal mas os dados estão em três exportações diferentes; ou simplesmente quer manter um histórico de notas fiscais organizado por mês em um só lugar.',
      'seo_p2': 'A alternativa manual — imprimir tudo e escanear junto — além de trabalhosa, degrada a qualidade do documento. Com uma ferramenta online como esta, o processo é digital do começo ao fim: as páginas são copiadas com fidelidade total, sem perda de qualidade, fontes ou metadados originais.',
      'warn_text': 'Atenção com PDFs protegidos por senha: se algum dos arquivos estiver com senha de abertura, use primeiro a ferramenta Remover Senha PDF e depois volte aqui para juntar normalmente.',
      'warn_link': 'Remover Senha PDF',
      'use_h2': 'Quando usar — os 4 cenários mais comuns',
      'use1_h': 'Documentos jurídicos e contratuais',
      'use1_p': 'Contratos, anexos e atas costumam vir separados. Juntar tudo em um PDF facilita o envio para assinatura digital e garante que nenhuma parte se perca no e-mail.',
      'use2_h': 'Relatórios e apresentações',
      'use2_p': 'Unifique dados de diferentes fontes — planilhas, slides e documentos de texto — em um único PDF profissional para enviar ao cliente ou à diretoria.',
      'use3_h': 'Portfólios e currículos',
      'use3_p': 'Designers, fotógrafos e freelancers reúnem trabalhos de projetos diferentes em um portfólio único. Muito mais prático do que enviar dezenas de arquivos avulsos.',
      'use4_h': 'Notas fiscais e comprovantes',
      'use4_p': 'Agrupe NFs do mês em um único arquivo para enviar ao contador. Economiza tempo na organização e evita esquecer documentos avulsos no processo.',
      'cmp_h2': 'FileBito vs. outras ferramentas — veja a diferença',
      'cmp_col1': 'Recurso',
      'cmp_col2': 'FileBito',
      'cmp_col3': 'Adobe Acrobat',
      'cmp_col4': 'Outros online',
      'cmp_r1': 'Grátis sem limite de uso',
      'cmp_r2': 'Sem upload para servidor',
      'cmp_r3': 'Sem cadastro obrigatório',
      'cmp_r4': 'Funciona offline',
      'cmp_yes': '✓ Sim',
      'cmp_yes2': '✓ Local',
      'cmp_yes3': '✓ Após carregar',
      'cmp_yes4': '✓ App desktop',
      'cmp_no1': '✗ Pago',
      'cmp_no2': '✗ Nuvem',
      'cmp_no3': '✗ Obrigatório',
      'cmp_no4': '✗ Limite diário',
      'cmp_no5': '✗ Para salvar',
      'cmp_no6': '✗ Precisa internet',
      'faq_h2': 'Perguntas frequentes sobre juntar PDFs',
      'faq1_q': 'Quantos PDFs posso combinar de uma só vez?',
      'faq1_a': 'Não há limite de quantidade. O processamento ocorre inteiramente no seu dispositivo, então o único limitante é a memória RAM disponível. Para documentos com centenas de páginas ou muitas imagens em alta resolução, recomendamos comprimir os arquivos individualmente antes de juntar.',
      'faq2_q': 'A qualidade das páginas é mantida após a junção?',
      'faq2_a': 'Sim, completamente. A ferramenta copia as páginas no formato vetorial original, sem recomprimir imagens nem alterar fontes ou formatação. O PDF final tem exatamente a mesma qualidade dos arquivos de entrada.',
      'faq3_q': 'Meus arquivos ficam armazenados em algum servidor?',
      'faq3_a': 'Não. Todo o processamento acontece no seu navegador usando JavaScript — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião depois que a página carregar.',
      'faq4_q': 'Posso juntar PDF com arquivos Word ou Excel?',
      'faq4_a': 'A ferramenta trabalha exclusivamente com arquivos PDF. Para converter Word ou Excel antes de juntar, use a opção Salvar como PDF no próprio Office (Arquivo, Exportar, PDF).',
      'faq5_q': 'Funciona bem no celular e no tablet?',
      'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS. O desempenho pode variar em PDFs muito grandes em dispositivos com memória limitada.',
      'rel_h2': 'Outras ferramentas que você pode precisar',
      'rel1': 'Dividir PDF',
      'rel2': 'Comprimir PDF',
      'rel3': 'Reorganizar páginas',
      'rel4': 'Proteger PDF',
      'rel5': 'Imagem para PDF',
      'rel6': 'Remover senha',
      'cta_p': 'Pronto para juntar seus PDFs?',
      'cta_span': 'Role para o topo e arraste seus arquivos na área de upload'
    },
    'en': {
      'h1': 'How to merge PDFs online for free — no software needed',
      'lead': 'Need to combine two contracts, consolidate a report spread across multiple files, or build a single portfolio? This tool merges as many PDFs as you want into one document in seconds — right in your browser, without uploading to external servers or creating an account.',
      'breadcrumb_cat': 'PDF Tools',
      'breadcrumb_cur': 'Merge PDF online free',
      'badge_free': '100% free',
      'badge_noreg': 'No sign-up',
      'badge_local': 'Processed in browser',
      'badge_priv': 'Files never leave your device',
      'how_label': 'How it works — 3 simple steps',
      'step1_lbl': 'Add your PDFs',
      'step1_sub': 'Click or drag files to the upload area above',
      'step2_lbl': 'Reorder as needed',
      'step2_sub': 'Drag cards to set the final sequence',
      'step3_lbl': 'Download the merged PDF',
      'step3_sub': 'One click — ready to use immediately',
      'stat1_v': 'Unlimited',
      'stat1_l': 'files per operation',
      'stat2_v': '&lt; 3s',
      'stat2_l': 'average processing time',
      'stat3_v': '0 KB',
      'stat3_l': 'sent to any server',
      'stat4_v': 'PDF 1.7',
      'stat4_l': 'maximum compatibility',
      'seo_h2': 'What merging PDFs means and when you actually need it',
      'seo_p1': 'Merging PDFs means combining two or more separate files into a single cohesive document. It sounds simple, but the need comes up in very specific everyday situations: an office asks for a contract along with your ID and proof of address in one file; you need to deliver a monthly report but the data is spread across three different exports; or you simply want to keep an organized archive of invoices for each month in one place.',
      'seo_p2': 'The manual alternative — printing everything and scanning it together — is time-consuming and degrades document quality. With an online tool like this one, the process is fully digital from start to finish: pages are copied with complete fidelity, with no loss of quality, fonts, or original metadata.',
      'warn_text': 'Heads up with password-protected PDFs: if any file has an opening password, first use the Remove PDF Password tool and then come back here to merge normally.',
      'warn_link': 'Remove PDF Password',
      'use_h2': 'When to use it — the 4 most common scenarios',
      'use1_h': 'Legal and contractual documents',
      'use1_p': 'Contracts, attachments and meeting minutes often come as separate files. Merging them into one PDF makes it easy to send for digital signing and ensures nothing gets lost in an email thread.',
      'use2_h': 'Reports and presentations',
      'use2_p': 'Combine data from different sources — spreadsheets, slides and text documents — into a single professional PDF to send to clients or management.',
      'use3_h': 'Portfolios and résumés',
      'use3_p': 'Designers, photographers and freelancers gather work from different projects into a single portfolio. Far more practical than sending dozens of separate files.',
      'use4_h': 'Invoices and receipts',
      'use4_p': 'Group monthly invoices into a single file to send to your accountant. Saves time organizing and prevents forgetting individual documents in the process.',
      'cmp_h2': 'FileBito vs. other tools — see the difference',
      'cmp_col1': 'Feature',
      'cmp_col2': 'FileBito',
      'cmp_col3': 'Adobe Acrobat',
      'cmp_col4': 'Other online tools',
      'cmp_r1': 'Free with no usage limit',
      'cmp_r2': 'No server upload',
      'cmp_r3': 'No mandatory sign-up',
      'cmp_r4': 'Works offline',
      'cmp_yes': '✓ Yes',
      'cmp_yes2': '✓ Local',
      'cmp_yes3': '✓ After loading',
      'cmp_yes4': '✓ Desktop app',
      'cmp_no1': '✗ Paid',
      'cmp_no2': '✗ Cloud',
      'cmp_no3': '✗ Required',
      'cmp_no4': '✗ Daily limit',
      'cmp_no5': '✗ To save',
      'cmp_no6': '✗ Needs internet',
      'faq_h2': 'Frequently asked questions about merging PDFs',
      'faq1_q': 'How many PDFs can I combine at once?',
      'faq1_a': 'There is no limit to the number of files. Processing happens entirely on your device, so the only constraint is the available RAM. For documents with hundreds of pages or many high-resolution images, we recommend compressing files individually before merging.',
      'faq2_q': 'Is page quality preserved after merging?',
      'faq2_a': 'Yes, completely. The tool copies pages in their original vector format, without recompressing images or altering fonts and formatting. The final PDF has exactly the same quality as the input files.',
      'faq3_q': 'Are my files stored on any server?',
      'faq3_a': 'No. All processing happens in your browser using JavaScript — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
      'faq4_q': 'Can I merge PDFs with Word or Excel files?',
      'faq4_a': 'The tool works exclusively with PDF files. To convert Word or Excel documents first, use the Save as PDF option in Office (File, Export, PDF).',
      'faq5_q': 'Does it work well on mobile and tablet?',
      'faq5_a': 'Yes. FileBito is fully responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS. Performance may vary with very large PDFs on memory-limited devices.',
      'rel_h2': 'Other tools you might need',
      'rel1': 'Split PDF',
      'rel2': 'Compress PDF',
      'rel3': 'Reorder pages',
      'rel4': 'Protect PDF',
      'rel5': 'Image to PDF',
      'rel6': 'Remove password',
      'cta_p': 'Ready to merge your PDFs?',
      'cta_span': 'Scroll up and drag your files to the upload area'
    },
};

  var lang = (typeof getCurrentLang === 'function') ? getCurrentLang() : 'pt';
  var tx = ART_I18N[lang] || ART_I18N['pt'];
  function s(k) { return tx[k] || ART_I18N['pt'][k] || k; }

  var art = document.createElement('article');
  art.className = 'tool-seo-article';
  art.setAttribute('itemscope', '');
  art.setAttribute('itemtype', 'https://schema.org/HowTo');
  art.innerHTML = `
<style>
.tool-seo-article{max-width:760px;margin:3rem auto 0;font-family:inherit;color:var(--text)}
.art-sep{border:none;border-top:1.5px solid var(--border);margin:0 0 2.5rem}
.art-trust{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1.5rem}
.art-badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;background:var(--bg-surface);color:var(--text-dim);border:1px solid var(--border)}
.art-h1{font-size:1.55rem;font-weight:800;line-height:1.25;margin:0 0 0.9rem;color:var(--text)}
.art-lead{font-size:0.95rem;line-height:1.75;color:var(--text-dim);margin:0 0 2rem}
.art-how{background:var(--bg-surface);border-radius:14px;border:1px solid var(--border);padding:1.5rem;margin-bottom:2rem}
.art-how-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--text-muted);margin:0 0 1.25rem}
.art-steps{display:flex;align-items:flex-start;flex-wrap:wrap;gap:4px}
.art-step{display:flex;flex-direction:column;align-items:center;text-align:center;flex:1;min-width:110px}
.art-step-n{width:32px;height:32px;border-radius:50%;background:#ff6b35;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;margin:0 auto 10px;flex-shrink:0}
.art-step-icon{width:60px;height:68px;background:var(--bg-card);border-radius:8px;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 8px}
.art-step-lbl{font-size:12px;font-weight:700;color:var(--text);margin:0 0 3px;line-height:1.3}
.art-step-sub{font-size:11px;color:var(--text-dim);line-height:1.4;margin:0}
.art-arrow{font-size:20px;color:var(--text-dim);opacity:.3;padding:0 2px;margin-top:32px;flex-shrink:0}
.art-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-bottom:2rem}
.art-stat{background:var(--bg-surface);border-radius:10px;padding:0.9rem 1rem}
.art-stat-v{font-size:1.25rem;font-weight:800;color:var(--text);margin:0 0 2px}
.art-stat-l{font-size:11px;color:var(--text-dim);margin:0;line-height:1.3}
.art-h2{font-size:1.15rem;font-weight:800;color:var(--text);margin:0 0 0.75rem;line-height:1.3}
.art-h3{font-size:0.9rem;font-weight:700;color:var(--text);margin:0 0 0.4rem}
.art-p{font-size:0.88rem;line-height:1.75;color:var(--text-dim);margin:0 0 0.85rem}
.art-p:last-child{margin:0}
.art-block{margin-bottom:2rem}
.art-use-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:2rem}
.art-use-card{background:var(--bg-card);border-radius:12px;border:1px solid var(--border);padding:1.1rem}
.art-use-icon{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;margin-bottom:10px}
.art-cmp{width:100%;border-collapse:collapse;margin-bottom:2rem;font-size:0.82rem}
.art-cmp th{text-align:left;padding:7px 11px;background:var(--bg-surface);color:var(--text-dim);font-weight:700;border-bottom:1px solid var(--border)}
.art-cmp td{padding:8px 11px;border-bottom:1px solid var(--border);color:var(--text);vertical-align:middle}
.art-cmp td:nth-child(2){background:rgba(255,107,53,.05)}
.art-cmp tr:last-child td{border-bottom:none}
.pill-y{display:inline-flex;font-size:10px;font-weight:700;padding:2px 8px;border-radius:12px;background:#EAF3DE;color:#27500A}
.pill-n{display:inline-flex;font-size:10px;font-weight:700;padding:2px 8px;border-radius:12px;background:#FCEBEB;color:#791F1F}
.art-faq{border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:2rem}
.art-faq-item{background:var(--bg-card);padding:1rem 1.1rem;border-top:1px solid var(--border)}
.art-faq-item:first-child{border-top:none}
.art-faq-q{font-size:0.87rem;font-weight:700;color:var(--text);margin:0 0 0.45rem;display:flex;align-items:flex-start;gap:8px}
.art-faq-dot{width:16px;height:16px;border-radius:50%;background:#ff6b35;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px}
.art-faq-a{font-size:0.82rem;line-height:1.65;color:var(--text-dim);margin:0;padding-left:24px}
.art-rel{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:2rem}
.art-rel-a{display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;color:var(--text-dim);cursor:pointer;padding:6px 13px;border-radius:20px;border:1px solid var(--border);background:var(--bg-card)}
.art-cta{background:var(--bg-surface);border-radius:12px;border:1px solid var(--border);padding:1.25rem;text-align:center;margin-bottom:1rem}
.art-cta p{font-size:0.95rem;font-weight:700;color:var(--text);margin:0 0 0.3rem}
.art-cta span{font-size:0.82rem;color:var(--text-dim)}
</style>

<hr class="art-sep">

<div class="art-trust">
  <span class="art-badge"><svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1l1.1 3.4H10L7.4 6.3l1 3.2L5.5 7.6 3.1 9.5l1-3.2L1.5 4.4h3.4z" fill="#BA7517"/></svg>${s('badge_free')}</span>
  <span class="art-badge"><svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1.5l3.5 1.3v3.7c0 1.8-3.5 3.5-3.5 3.5S2 8.3 2 6.5V2.8l3.5-1.3z" stroke="#185FA5" stroke-width=".9" fill="none"/></svg>${s('badge_noreg')}</span>
  <span class="art-badge"><svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="#3B6D11" stroke-width=".9"/><path d="M3.5 5.5l1.5 1.5L8 3.5" stroke="#3B6D11" stroke-width=".9" stroke-linecap="round"/></svg>${s('badge_local')}</span>
  <span class="art-badge"><svg width="11" height="11" viewBox="0 0 11 11" fill="none"><rect x="1" y="1" width="9" height="9" rx="2" stroke="#534AB7" stroke-width=".9"/><path d="M3.5 5.5h4M5.5 3.5v4" stroke="#534AB7" stroke-width=".9" stroke-linecap="round"/></svg>${s('badge_priv')}</span>
</div>

<h1 class="art-h1" itemprop="name">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>

<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step" itemprop="step" itemscope itemtype="https://schema.org/HowToStep">
      <div class="art-step-n">1</div>
      <div class="art-step-icon"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="5" y="4" width="11" height="15" rx="2" stroke="#ff6b35" stroke-width="1.3" fill="none"/><rect x="11" y="7" width="11" height="15" rx="2" stroke="#378ADD" stroke-width="1.3" fill="none"/><path d="M8 10h5M8 13h4" stroke="#ff6b35" stroke-width="1" stroke-linecap="round"/><path d="M14 11h5M14 14h3" stroke="#378ADD" stroke-width="1" stroke-linecap="round"/></svg></div>
      <p class="art-step-lbl" itemprop="name">${s('step1_lbl')}</p>
      <p class="art-step-sub">${s('step1_sub')}</p>
    </div>
    <div class="art-arrow">›</div>
    <div class="art-step" itemprop="step" itemscope itemtype="https://schema.org/HowToStep">
      <div class="art-step-n">2</div>
      <div class="art-step-icon"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="3" y="8" width="24" height="6" rx="2" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="1"/><rect x="3" y="16" width="24" height="6" rx="2" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/><path d="M25 10.5h2M25 19h2" stroke="#888" stroke-width="1" stroke-linecap="round"/><path d="M23 13l2-2.5 2 2.5M23 17l2 2.5 2-2.5" stroke="#639922" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <p class="art-step-lbl" itemprop="name">${s('step2_lbl')}</p>
      <p class="art-step-sub">${s('step2_sub')}</p>
    </div>
    <div class="art-arrow">›</div>
    <div class="art-step" itemprop="step" itemscope itemtype="https://schema.org/HowToStep">
      <div class="art-step-n">3</div>
      <div class="art-step-icon"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="6" y="3" width="18" height="20" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="1.3"/><path d="M11 13l3 3 5-5" stroke="#27500A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 23v4M12 25l3 2.5 3-2.5" stroke="#639922" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <p class="art-step-lbl" itemprop="name">${s('step3_lbl')}</p>
      <p class="art-step-sub">${s('step3_sub')}</p>
    </div>
  </div>
</div>

<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>

<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>

<div class="art-warn">
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style="flex-shrink:0;margin-top:1px"><path d="M9 2L1.5 15.5h15L9 2z" stroke="#BA7517" stroke-width="1.2" fill="none" stroke-linejoin="round"/><path d="M9 7v4M9 13v.5" stroke="#BA7517" stroke-width="1.4" stroke-linecap="round"/></svg>
  <p class="art-warn-t"><strong id="art-warn-bold"></strong> <span id="art-warn-body"></span></p>
</div>

<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>

<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_col1')}</th><th>${s('cmp_col2')}</th><th>${s('cmp_col3')}</th><th>${s('cmp_col4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_yes')}</span></td><td><span class="pill-n">${s('cmp_no1')}</span></td><td><span class="pill-n">${s('cmp_no4')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yes2')}</span></td><td><span class="pill-n">${s('cmp_no2')}</span></td><td><span class="pill-n">${s('cmp_no2')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_yes')}</span></td><td><span class="pill-n">${s('cmp_no3')}</span></td><td><span class="pill-n">${s('cmp_no5')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_yes3')}</span></td><td><span class="pill-y">${s('cmp_yes4')}</span></td><td><span class="pill-n">${s('cmp_no6')}</span></td></tr>
  </tbody>
</table>

<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq" itemscope itemtype="https://schema.org/FAQPage">
  <div class="art-faq-item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
    <p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span itemprop="name">${s('faq1_q')}</span></p>
    <p class="art-faq-a" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${s('faq1_a')}</span></p>
  </div>
  <div class="art-faq-item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
    <p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span itemprop="name">${s('faq2_q')}</span></p>
    <p class="art-faq-a" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${s('faq2_a')}</span></p>
  </div>
  <div class="art-faq-item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
    <p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span itemprop="name">${s('faq3_q')}</span></p>
    <p class="art-faq-a" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${s('faq3_a')}</span></p>
  </div>
  <div class="art-faq-item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
    <p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span itemprop="name">${s('faq4_q')}</span></p>
    <p class="art-faq-a" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${s('faq4_a')}</span></p>
  </div>
  <div class="art-faq-item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
    <p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span itemprop="name">${s('faq5_q')}</span></p>
    <p class="art-faq-a" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${s('faq5_a')}</span></p>
  </div>
</div>

<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1" y="1" width="5" height="11" rx="1.5" stroke="currentColor" stroke-width=".9"/><rect x="7" y="1" width="5" height="11" rx="1.5" stroke="currentColor" stroke-width=".9"/></svg>${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1.5" y="1.5" width="10" height="10" rx="1.5" stroke="currentColor" stroke-width=".9"/><path d="M4 6.5h5M6.5 4v5" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/></svg>${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" stroke-width=".9"/><rect x="7" y="1" width="5" height="5" rx="1" stroke="currentColor" stroke-width=".9"/><rect x="1" y="7" width="5" height="5" rx="1" stroke="currentColor" stroke-width=".9"/><rect x="7" y="7" width="5" height="5" rx="1" stroke="currentColor" stroke-width=".9" stroke-dasharray="2 1.5"/></svg>${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1l4 1.5v3.5c0 2.5-4 5-4 5S2.5 8.5 2.5 6V2.5L6.5 1z" stroke="currentColor" stroke-width=".9" fill="none" stroke-linejoin="round"/></svg>${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('img-to-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1" y="1" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width=".9"/><circle cx="3.5" cy="3.5" r="1" fill="currentColor" opacity=".6"/><path d="M1 7l3-3 3 3M9 5v6M7 9l2 2 2-2" stroke="currentColor" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/></svg>${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')"><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="2" y="6" width="9" height="6" rx="1.5" stroke="currentColor" stroke-width=".9"/><path d="M4 6V4.5a2.5 2.5 0 015 0" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/><circle cx="6.5" cy="9" r=".8" fill="currentColor"/></svg>${s('rel6')}</span>
</div>

<div class="art-cta">
  <p>${s('cta_p')}</p>
  <span>${s('cta_span')}</span>
</div>
`;
  container.appendChild(art);
  // Set warn text (avoid quote issues in template literal)
  var warnBold = art.querySelector('#art-warn-bold');
  var warnBody = art.querySelector('#art-warn-body');
  var warnFull = s('warn_text');
  var warnParts = warnFull.indexOf(':') > -1 ? [warnFull.substring(0, warnFull.indexOf(':')), warnFull.substring(warnFull.indexOf(':') + 1).trim()] : ['', warnFull];
  if (warnBold) warnBold.textContent = warnParts[0] + ':';
  if (warnBody) {
    var warnLink = s('warn_link');
    var bodyText = warnParts[1];
    var linkIdx = bodyText.indexOf(warnLink);
    if (linkIdx > -1) {
      warnBody.appendChild(document.createTextNode(bodyText.substring(0, linkIdx)));
      var sp = document.createElement('span');
      sp.className = 'art-warn-link';
      sp.textContent = warnLink;
      sp.onclick = function(){ openTool('unlock-pdf'); };
      warnBody.appendChild(sp);
      warnBody.appendChild(document.createTextNode(bodyText.substring(linkIdx + warnLink.length)));
    } else {
      warnBody.textContent = bodyText;
    }
  }
}



// ===== SEO ARTICLES — PDF TOOLS (batch 1) =====

function appendCompressPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como comprimir PDF online e grátis — reduza o tamanho sem perder qualidade',
        'lead': 'Arquivo PDF muito grande para enviar por e-mail ou fazer upload? Esta ferramenta reduz o tamanho do PDF em até 85% mantendo a qualidade visual das páginas — direto no navegador, sem enviar seus documentos para nenhum servidor.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Escolha o nível',
        'step2_sub': 'Selecione baixo, médio ou alto grau de compressão',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': '85%',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 5s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': 'PDF 1.7',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que comprimir um PDF e quando isso faz diferença',
        'seo_p1': 'PDFs gerados por editores de texto ou exportados de aplicativos costumam ser muito maiores do que precisam ser. Isso acontece porque imagens em alta resolução são incorporadas sem otimização, fontes completas são embutidas e há dados desnecessários no arquivo. A compressão resolve isso sem alterar o visual do documento.',
        'seo_p2': 'A diferença prática é enorme: um PDF de 15 MB comprimido pode chegar a 2-3 MB, passando facilmente pelos limites de e-mail corporativo e portais de upload. O processo é reversível — a qualidade visual permanece adequada para leitura e impressão.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'E-mails corporativos',
        'use1_p': 'A maioria dos servidores de e-mail limita anexos a 10-25 MB. Comprimir o PDF permite enviar relatórios completos sem dividir o arquivo.',
        'use2_h': 'Portais de upload',
        'use2_p': 'Sites governamentais e formulários online muitas vezes têm limite de 2-5 MB. Comprima antes de tentar o upload.',
        'use3_h': 'Armazenamento em nuvem',
        'use3_p': 'Economize espaço no Google Drive, Dropbox ou OneDrive comprimindo arquivos que raramente precisam de qualidade máxima.',
        'use4_h': 'Sites e apps',
        'use4_p': 'PDFs incorporados em sites ou aplicativos carregam mais rápido quando otimizados, melhorando a experiência do usuário.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Comprimir PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A compressão altera o conteúdo do PDF?',
        'faq2_a': 'Não. O texto, estrutura e layout do documento são preservados completamente. O que é reduzido são as imagens embutidas — com compressão adaptada para manter boa aparência visual.',
        'faq3_q': 'Quanto posso reduzir o tamanho?',
        'faq3_a': 'Depende do conteúdo. PDFs com muitas imagens em alta resolução podem ser reduzidos em 70-90%. PDFs com apenas texto têm pouca margem de compressão pois já são eficientes por natureza.',
        'faq4_q': 'A qualidade das imagens no PDF vai piorar?',
        'faq4_a': 'Ligeiramente, mas de forma imperceptível para leitura na tela e impressão normal. Se precisar de qualidade máxima para impressão profissional, use a configuração de compressão baixa.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Juntar PDF',
        'rel2': 'Dividir PDF',
        'rel3': 'Rotacionar PDF',
        'rel4': 'Imagem para PDF',
        'rel5': 'Proteger PDF',
        'rel6': 'Reorganizar',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to compress a PDF online for free — reduce file size without losing quality',
        'lead': 'PDF too large to email or upload? This tool reduces PDF file size by up to 85% while maintaining the visual quality of pages — directly in your browser, without sending your documents to any server.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Choose the level',
        'step2_sub': 'Select low, medium or high compression degree',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': '85%',
        'stat1_l': 'uses per day',
        'stat2_v': '< 5s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': 'PDF 1.7',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why compress a PDF and when it makes a difference',
        'seo_p1': 'PDFs generated by word processors or exported from applications are often much larger than they need to be. This happens because high-resolution images are embedded without optimization, complete fonts are included and there is unnecessary data in the file. Compression fixes this without altering the visual appearance of the document.',
        'seo_p2': 'The practical difference is enormous: a 15 MB PDF can reach 2-3 MB after compression, easily fitting within corporate email limits and upload portals. The process is safe — visual quality remains adequate for reading and printing.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Corporate emails',
        'use1_p': 'Most email servers limit attachments to 10-25 MB. Compressing the PDF lets you send complete reports without splitting the file.',
        'use2_h': 'Upload portals',
        'use2_p': 'Government websites and online forms often have a 2-5 MB size limit. Compress before trying to upload.',
        'use3_h': 'Cloud storage',
        'use3_p': 'Save space on Google Drive, Dropbox or OneDrive by compressing files that rarely need maximum quality.',
        'use4_h': 'Websites and apps',
        'use4_p': 'PDFs embedded in websites or apps load faster when optimized, improving the user experience.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Compress PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Does compression alter PDF content?',
        'faq2_a': 'No. The text, structure and layout of the document are fully preserved. What is reduced are embedded images — with compression adapted to maintain good visual appearance.',
        'faq3_q': 'How much can I reduce the file size?',
        'faq3_a': 'It depends on the content. PDFs with many high-resolution images can be reduced by 70-90%. Text-only PDFs have little compression margin as they are already efficient by nature.',
        'faq4_q': 'Will the image quality in the PDF get worse?',
        'faq4_a': 'Slightly, but imperceptibly for screen reading and normal printing. If you need maximum quality for professional printing, use the low compression setting.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Merge PDF',
        'rel2': 'Split PDF',
        'rel3': 'Rotate PDF',
        'rel4': 'Image to PDF',
        'rel5': 'Protect PDF',
        'rel6': 'Reorder Pages',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendRotatePdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como rotacionar PDF online e grátis — corrija a orientação das páginas sem instalar nada',
        'lead': 'Recebeu um PDF com páginas na orientação errada? Precisa girar apenas algumas páginas ou o documento inteiro? Esta ferramenta corrige a orientação em segundos, escolhendo 90°, 180° ou 270° — sem perda de qualidade.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Selecione as páginas',
        'step2_sub': 'Escolha quais páginas girar e o ângulo',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando a orientação do PDF fica errada e como corrigir',
        'seo_p1': 'Páginas rotacionadas incorretamente são um problema frequente em PDFs vindos de scans, exportações de aplicativos móveis ou documentos recebidos de diferentes sistemas. Ler um PDF com metade das páginas deitadas é frustrante e impede o fluxo de trabalho.',
        'seo_p2': 'A correção de orientação não recomprime imagens nem altera o conteúdo — apenas muda os metadados de rotação do PDF. O resultado é um arquivo com as mesmas páginas na orientação correta, mantendo resolução e qualidade originais.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Scans digitalizados',
        'use1_p': 'Documentos digitalizados frequentemente ficam com orientação incorreta. Corrija de uma vez antes de compartilhar.',
        'use2_h': 'Documentos mistos',
        'use2_p': 'PDFs com páginas em orientação diferente — algumas retrato, outras paisagem — podem ser uniformizados.',
        'use3_h': 'Relatórios técnicos',
        'use3_p': 'Tabelas largas e diagramas em paisagem que precisam ser rotacionados para leitura correta em monitores ou impressão.',
        'use4_h': 'Arquivos recebidos',
        'use4_p': 'Corrija PDFs de clientes ou fornecedores com orientação errada antes de repassar ou arquivar.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Rotacionar PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso girar apenas algumas páginas?',
        'faq2_a': 'Sim. Você pode selecionar páginas específicas ou intervalos para girar, mantendo as demais na orientação original.',
        'faq3_q': 'A rotação afeta a qualidade do PDF?',
        'faq3_a': 'Não. A rotação muda apenas os metadados de orientação do PDF, sem recomprimir imagens ou alterar o conteúdo das páginas.',
        'faq4_q': 'Quais ângulos posso usar?',
        'faq4_a': 'Você pode girar em 90° (para a direita), 180° (de cabeça para baixo) ou 270° (para a esquerda), escolhendo o ângulo correto para cada necessidade.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Juntar PDF',
        'rel2': 'Dividir PDF',
        'rel3': 'Comprimir PDF',
        'rel4': 'Reorganizar',
        'rel5': 'Imagem para PDF',
        'rel6': 'Extrair Páginas',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to rotate a PDF online for free — fix page orientation without installing anything',
        'lead': 'Received a PDF with pages in the wrong orientation? Need to rotate just a few pages or the entire document? This tool fixes the orientation in seconds, choosing 90°, 180° or 270° — without any quality loss.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Select the pages',
        'step2_sub': 'Choose which pages to rotate and the angle',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When PDF orientation goes wrong and how to fix it',
        'seo_p1': 'Incorrectly rotated pages are a frequent problem in PDFs from scans, mobile app exports or documents received from different systems. Reading a PDF with half the pages sideways is frustrating and disrupts the workflow.',
        'seo_p2': 'Orientation correction does not recompress images or alter content — it only changes the PDF\'s rotation metadata. The result is a file with the same pages in the correct orientation, preserving original resolution and quality.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Scanned documents',
        'use1_p': 'Digitized documents frequently end up with incorrect orientation. Fix them all at once before sharing.',
        'use2_h': 'Mixed documents',
        'use2_p': 'PDFs with pages in different orientations — some portrait, some landscape — can be standardized.',
        'use3_h': 'Technical reports',
        'use3_p': 'Wide tables and diagrams in landscape that need to be rotated for correct reading on monitors or printing.',
        'use4_h': 'Received files',
        'use4_p': 'Fix PDFs from clients or suppliers with wrong orientation before forwarding or archiving.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Rotate PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I rotate only specific pages?',
        'faq2_a': 'Yes. You can select specific pages or ranges to rotate, keeping the rest in their original orientation.',
        'faq3_q': 'Does rotation affect PDF quality?',
        'faq3_a': 'No. Rotation only changes the orientation metadata of the PDF, without recompressing images or altering page content.',
        'faq4_q': 'Which angles can I use?',
        'faq4_a': 'You can rotate 90° (right), 180° (upside down) or 270° (left), choosing the correct angle for each need.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Merge PDF',
        'rel2': 'Split PDF',
        'rel3': 'Compress PDF',
        'rel4': 'Reorder Pages',
        'rel5': 'Image to PDF',
        'rel6': 'Extract Pages',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgToPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como converter imagem para PDF online e grátis — JPG, PNG e mais em segundos',
        'lead': 'Precisa transformar fotos, prints ou imagens em um documento PDF para enviar, imprimir ou arquivar? Esta ferramenta converte JPG, PNG, WebP e outros formatos em PDF em segundos — tudo no navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione uma ou mais imagens (JPG, PNG, WebP, BMP)',
        'step2_lbl': 'Ordene as imagens',
        'step2_sub': 'Arraste para definir a sequência das páginas no PDF',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que converter imagens para PDF e quando é a melhor opção',
        'seo_p1': 'Imagens avulsas são difíceis de compartilhar profissionalmente — cada arquivo é separado, não há numeração de páginas e o destinatário pode ter problemas para visualizar formatos menos comuns. O PDF resolve isso: um único arquivo universalmente aberto, com todas as imagens organizadas em sequência.',
        'seo_p2': 'Casos práticos são inúmeros: um arquiteto que recebe fotos de obra e precisa consolidar em um relatório, um estudante que escaneou páginas de livro com o celular, ou um vendedor que precisa enviar catálogo de produtos em formato profissional.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Digitalização improvisada',
        'use1_p': 'Fotos de documentos tiradas com smartphone podem ser organizadas e convertidas em PDF profissional para envio oficial.',
        'use2_h': 'Relatórios fotográficos',
        'use2_p': 'Fotos de inspeção, obra ou evento organizadas em um PDF com sequência correta para apresentação ao cliente.',
        'use3_h': 'Portfólios visuais',
        'use3_p': 'Designers e fotógrafos que querem apresentar trabalhos em um único PDF sem comprometer a qualidade das imagens.',
        'use4_h': 'Catálogos e cardápios',
        'use4_p': 'Imagens de produtos ou pratos convertidas em PDF para enviar a clientes por e-mail ou WhatsApp.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Imagem para PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Quais formatos de imagem são aceitos?',
        'faq2_a': 'JPG/JPEG, PNG, WebP, BMP e GIF são suportados. Para outros formatos, use primeiro a ferramenta Converter Imagem para convertê-los para PNG ou JPG.',
        'faq3_q': 'A qualidade das imagens é preservada no PDF?',
        'faq3_a': 'Sim. As imagens são inseridas no PDF na resolução original sem recompressão adicional, mantendo a qualidade que você enviou.',
        'faq4_q': 'Posso definir o tamanho da página do PDF?',
        'faq4_a': 'Sim. Você pode usar o tamanho original da imagem como página ou adaptar para formatos padrão como A4, Letter, entre outros.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir PDF',
        'rel2': 'Comprimir Imagem',
        'rel3': 'Converter Imagem',
        'rel4': 'Proteger PDF',
        'rel5': 'PDF para JPG',
        'rel6': 'Juntar PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to convert image to PDF online for free — JPG, PNG and more in seconds',
        'lead': 'Need to turn photos, screenshots or images into a PDF document to send, print or archive? This tool converts JPG, PNG, WebP and other formats to PDF in seconds — all in your browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select one or more images (JPG, PNG, WebP, BMP)',
        'step2_lbl': 'Order the images',
        'step2_sub': 'Drag to set the page sequence in the PDF',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why convert images to PDF and when it\'s the best option',
        'seo_p1': 'Standalone images are hard to share professionally — each file is separate, there are no page numbers and recipients may have trouble viewing less common formats. PDF solves this: a single universally-opened file with all images organized in sequence.',
        'seo_p2': 'Practical cases are numerous: an architect who receives site photos and needs to consolidate them into a report, a student who scanned book pages with a phone, or a seller who needs to send a product catalog in a professional format.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Improvised scanning',
        'use1_p': 'Photos of documents taken with a smartphone can be organized and converted to professional PDF for official submission.',
        'use2_h': 'Photo reports',
        'use2_p': 'Inspection, construction or event photos organized in a PDF with the correct sequence for client presentation.',
        'use3_h': 'Visual portfolios',
        'use3_p': 'Designers and photographers who want to present work in a single PDF without compromising image quality.',
        'use4_h': 'Catalogs and menus',
        'use4_p': 'Product or dish images converted to PDF to send to clients by email or messaging apps.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Image to PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Which image formats are accepted?',
        'faq2_a': 'JPG/JPEG, PNG, WebP, BMP and GIF are supported. For other formats, first use the Convert Image tool to convert them to PNG or JPG.',
        'faq3_q': 'Is image quality preserved in the PDF?',
        'faq3_a': 'Yes. Images are inserted into the PDF at the original resolution without additional recompression, maintaining the quality you uploaded.',
        'faq4_q': 'Can I set the PDF page size?',
        'faq4_a': 'Yes. You can use the original image size as the page or adapt to standard formats like A4, Letter and others.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress PDF',
        'rel2': 'Compress Image',
        'rel3': 'Convert Image',
        'rel4': 'Protect PDF',
        'rel5': 'PDF to JPG',
        'rel6': 'Merge PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendProtectPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como proteger PDF com senha online e grátis — sem instalar software',
        'lead': 'Precisa restringir o acesso a um documento confidencial? Esta ferramenta adiciona senha ao PDF em segundos — tudo processado no seu navegador, sem que seus arquivos saiam do dispositivo em nenhum momento.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Digite a senha',
        'step2_sub': 'Crie uma senha segura para proteger o documento',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'PDF protegido pronto para compartilhar com segurança',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando proteger um PDF com senha é essencial',
        'seo_p1': 'Contratos, relatórios financeiros, prontuários médicos e documentos pessoais não devem ser compartilhados sem alguma camada de proteção. Adicionar senha ao PDF garante que apenas quem tem a credencial correta pode abrir e ler o documento, mesmo que o arquivo seja interceptado ou encaminhado acidentalmente.',
        'seo_p2': 'A proteção por senha é especialmente importante ao enviar documentos por e-mail — um canal que pode ser comprometido ou ter destinatários equivocados. Com o PDF protegido, o arquivo em si é inutilizável sem a senha, adicionando uma camada crítica de segurança.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentos confidenciais',
        'use1_p': 'Contratos, acordos e documentos com informações sensíveis que precisam ser protegidos antes de enviar por e-mail.',
        'use2_h': 'Dados financeiros e médicos',
        'use2_p': 'Relatórios financeiros, prontuários e laudos que exigem controle de acesso estrito.',
        'use3_h': 'Propriedade intelectual',
        'use3_p': 'Projetos, propostas comerciais e documentos proprietários que não devem ser lidos por terceiros não autorizados.',
        'use4_h': 'Compartilhamento seguro',
        'use4_p': 'Envie documentos por apps de mensagens ou armazenamento em nuvem com a tranquilidade de que apenas o destinatário certo pode abrir.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Proteger PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'O PDF protegido pode ser aberto em qualquer leitor?',
        'faq2_a': 'Sim. A proteção segue o padrão PDF — qualquer leitor como Adobe, Chrome, Firefox ou Preview do Mac pedirá a senha automaticamente ao abrir.',
        'faq3_q': 'Posso proteger um PDF que já tem conteúdo?',
        'faq3_a': 'Sim. A ferramenta adiciona proteção ao PDF existente sem alterar nenhum conteúdo — páginas, imagens, textos e formatação permanecem idênticos.',
        'faq4_q': 'Esqueci a senha do PDF que protegi. Como recuperar?',
        'faq4_a': 'Use a ferramenta Remover Senha PDF se souber a senha original. Sem a senha, não é possível remover a proteção — guarde sempre a senha em local seguro.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Remover Senha',
        'rel2': 'Juntar PDF',
        'rel3': 'Dividir PDF',
        'rel4': 'Comprimir PDF',
        'rel5': 'Assinar PDF',
        'rel6': 'Marca d\'água PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to protect a PDF with a password online for free — no software needed',
        'lead': 'Need to restrict access to a confidential document? This tool adds a password to the PDF in seconds — everything processed in your browser, with your files never leaving your device at any point.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Enter the password',
        'step2_sub': 'Create a strong password to protect the document',
        'step3_lbl': 'Download the result',
        'step3_sub': 'Protected PDF ready to share securely',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When protecting a PDF with a password is essential',
        'seo_p1': 'Contracts, financial reports, medical records and personal documents should not be shared without some layer of protection. Adding a password to the PDF ensures that only those with the correct credential can open and read the document, even if the file is intercepted or accidentally forwarded.',
        'seo_p2': 'Password protection is especially important when sending documents by email — a channel that can be compromised or reach unintended recipients. With the protected PDF, the file itself is unusable without the password, adding a critical security layer.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Confidential documents',
        'use1_p': 'Contracts, agreements and documents with sensitive information that need protection before emailing.',
        'use2_h': 'Financial and medical data',
        'use2_p': 'Financial reports, medical records and assessments that require strict access control.',
        'use3_h': 'Intellectual property',
        'use3_p': 'Projects, business proposals and proprietary documents that should not be read by unauthorized third parties.',
        'use4_h': 'Secure sharing',
        'use4_p': 'Send documents via messaging apps or cloud storage knowing that only the intended recipient can open them.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Protect PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can the protected PDF be opened in any reader?',
        'faq2_a': 'Yes. The protection follows the PDF standard — any reader like Adobe, Chrome, Firefox or Mac Preview will automatically prompt for the password when opening.',
        'faq3_q': 'Can I protect a PDF that already has content?',
        'faq3_a': 'Yes. The tool adds protection to the existing PDF without altering any content — pages, images, text and formatting remain identical.',
        'faq4_q': 'I forgot the password I set. How can I recover it?',
        'faq4_a': 'Use the Remove PDF Password tool if you know the original password. Without the password, it is not possible to remove the protection — always keep your password in a safe place.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Remove Password',
        'rel2': 'Merge PDF',
        'rel3': 'Split PDF',
        'rel4': 'Compress PDF',
        'rel5': 'Sign PDF',
        'rel6': 'PDF Watermark',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendUnlockPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como remover senha do PDF online e grátis — desproteja documentos facilmente',
        'lead': 'Tem um PDF protegido por senha que precisa editar, imprimir ou combinar com outros arquivos? Esta ferramenta remove a proteção do PDF em segundos — sem instalar nada, processado 100% no seu navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Digite a senha',
        'step2_sub': 'Informe a senha atual do PDF para descriptografá-lo',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'PDF sem senha pronto para usar livremente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando você precisa remover a senha de um PDF',
        'seo_p1': 'Receber PDFs protegidos por senha é comum em ambientes corporativos, mas a proteção pode atrapalhar quando você precisa editar o documento, extrair páginas, juntar com outros arquivos ou simplesmente imprimir sem digitar senha toda vez.',
        'seo_p2': 'A remoção de senha é um processo legítimo quando você conhece a senha e tem autorização para usar o documento. Esta ferramenta descriptografa o PDF usando a senha fornecida e gera um novo arquivo sem a proteção, mantendo 100% do conteúdo intacto.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentos próprios',
        'use1_p': 'Remova a senha de PDFs que você mesmo protegeu para facilitar edição, impressão ou compartilhamento futuro.',
        'use2_h': 'Fluxo de trabalho corporativo',
        'use2_p': 'PDFs de fornecedores ou parceiros que precisam ser integrados a outros documentos ou processados em lote.',
        'use3_h': 'Impressão facilitada',
        'use3_p': 'Imprima documentos protegidos sem precisar digitar a senha toda vez — remova a proteção uma vez e o arquivo fica livre.',
        'use4_h': 'Edição e combinação',
        'use4_p': 'Combine PDFs protegidos com outros documentos usando ferramentas de juntar ou reorganizar páginas.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Remover Senha',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Preciso conhecer a senha para remover a proteção?',
        'faq2_a': 'Sim. Esta ferramenta descriptografa o PDF usando a senha que você fornece. Não é possível remover proteção sem conhecer a senha original.',
        'faq3_q': 'O conteúdo do PDF é alterado?',
        'faq3_a': 'Não. O texto, imagens, formatação e estrutura do documento permanecem idênticos — apenas a proteção por senha é removida.',
        'faq4_q': 'Funciona com qualquer tipo de proteção PDF?',
        'faq4_a': 'Funciona com a proteção padrão de senha de abertura (V2/R3 e compatíveis). PDFs com proteção de permissões apenas (sem senha de abertura) podem ser processados sem senha.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Proteger PDF',
        'rel2': 'Juntar PDF',
        'rel3': 'Dividir PDF',
        'rel4': 'Comprimir PDF',
        'rel5': 'Assinar PDF',
        'rel6': 'Reorganizar',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to remove a PDF password online for free — unlock documents easily',
        'lead': 'Have a password-protected PDF that you need to edit, print or combine with other files? This tool removes PDF protection in seconds — no installation needed, 100% processed in your browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Enter the password',
        'step2_sub': 'Provide the current PDF password to decrypt it',
        'step3_lbl': 'Download the result',
        'step3_sub': 'Password-free PDF ready to use freely',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When you need to remove a PDF password',
        'seo_p1': 'Receiving password-protected PDFs is common in corporate environments, but the protection can get in the way when you need to edit the document, extract pages, merge with other files or simply print without typing a password every time.',
        'seo_p2': 'Password removal is a legitimate process when you know the password and are authorized to use the document. This tool decrypts the PDF using the provided password and generates a new file without the protection, keeping 100% of the content intact.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Your own documents',
        'use1_p': 'Remove the password from PDFs you protected yourself to make future editing, printing or sharing easier.',
        'use2_h': 'Corporate workflow',
        'use2_p': 'PDFs from suppliers or partners that need to be integrated with other documents or processed in batch.',
        'use3_h': 'Easier printing',
        'use3_p': 'Print protected documents without typing the password every time — remove the protection once and the file is free.',
        'use4_h': 'Editing and combining',
        'use4_p': 'Combine protected PDFs with other documents using merge or page reorder tools.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Remove Password',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Do I need to know the password to remove protection?',
        'faq2_a': 'Yes. This tool decrypts the PDF using the password you provide. It is not possible to remove protection without knowing the original password.',
        'faq3_q': 'Is PDF content altered?',
        'faq3_a': 'No. Text, images, formatting and document structure remain identical — only the password protection is removed.',
        'faq4_q': 'Does it work with any type of PDF protection?',
        'faq4_a': 'Works with standard opening password protection (V2/R3 and compatible). PDFs with permissions-only protection (no opening password) can be processed without a password.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Protect PDF',
        'rel2': 'Merge PDF',
        'rel3': 'Split PDF',
        'rel4': 'Compress PDF',
        'rel5': 'Sign PDF',
        'rel6': 'Reorder Pages',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendRearrangePdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como reorganizar páginas do PDF online e grátis — reordene sem instalar nada',
        'lead': 'Precisa mudar a ordem das páginas de um PDF? Mover o contrato para antes dos anexos, colocar o sumário na frente ou reorganizar um relatório? Esta ferramenta permite arrastar e soltar páginas na ordem certa em segundos.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Arraste as páginas',
        'step2_sub': 'Visualize as miniaturas e arraste para reordenar',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando reorganizar as páginas de um PDF faz diferença',
        'seo_p1': 'PDFs gerados automaticamente por sistemas, exportados de outros programas ou combinados a partir de múltiplas fontes frequentemente têm as páginas na ordem errada. Reorganizar manualmente — imprimindo e reescaneando — é lento e degrada a qualidade. A solução digital é reorganizar diretamente no arquivo.',
        'seo_p2': 'Casos práticos: relatórios de auditoria onde a conclusão deve vir antes do anexo, manuais técnicos onde os capítulos foram exportados fora de ordem, ou contratos onde páginas assinadas precisam ser inseridas no lugar correto.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentos corporativos',
        'use1_p': 'Relatórios, contratos e apresentações onde a ordem das seções precisa ser ajustada antes da entrega final.',
        'use2_h': 'Manuais e apostilas',
        'use2_p': 'Reorganize capítulos exportados fora de ordem ou insira páginas de capa, sumário e índice na posição correta.',
        'use3_h': 'Documentação de projetos',
        'use3_p': 'Projetos onde fotos, plantas e especificações técnicas precisam seguir uma sequência lógica para aprovação.',
        'use4_h': 'Documentos mesclados',
        'use4_p': 'PDFs criados juntando arquivos de diferentes fontes onde a ordem das páginas não ficou correta.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Reorganizar',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso visualizar as páginas antes de reordenar?',
        'faq2_a': 'Sim. A ferramenta mostra miniaturas de todas as páginas, permitindo visualizar o conteúdo antes de arrastar para a nova posição.',
        'faq3_q': 'A qualidade das páginas é mantida?',
        'faq3_a': 'Sim. A reorganização muda apenas a ordem das páginas no arquivo, sem recomprimir imagens ou alterar qualquer conteúdo.',
        'faq4_q': 'Posso também excluir páginas desnecessárias?',
        'faq4_a': 'Para excluir páginas, use a ferramenta Excluir Páginas. A reorganização é focada em reordenar sem remover.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Juntar PDF',
        'rel2': 'Dividir PDF',
        'rel3': 'Excluir Páginas',
        'rel4': 'Extrair Páginas',
        'rel5': 'Girar Páginas',
        'rel6': 'Comprimir PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to rearrange PDF pages online for free — reorder without installing anything',
        'lead': 'Need to change the page order of a PDF? Move the contract before the attachments, put the table of contents first or reorganize a report? This tool lets you drag and drop pages into the right order in seconds.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Drag the pages',
        'step2_sub': 'View thumbnails and drag to reorder',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When rearranging PDF pages makes a difference',
        'seo_p1': 'PDFs generated automatically by systems, exported from other programs or combined from multiple sources frequently have pages in the wrong order. Rearranging manually — printing and rescanning — is slow and degrades quality. The digital solution is to reorder directly in the file.',
        'seo_p2': 'Practical cases: audit reports where the conclusion should come before the appendix, technical manuals where chapters were exported out of order, or contracts where signed pages need to be inserted in the correct place.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Corporate documents',
        'use1_p': 'Reports, contracts and presentations where section order needs to be adjusted before final delivery.',
        'use2_h': 'Manuals and handbooks',
        'use2_p': 'Rearrange chapters exported out of order or insert cover, table of contents and index pages in the correct position.',
        'use3_h': 'Project documentation',
        'use3_p': 'Projects where photos, plans and technical specifications need to follow a logical sequence for approval.',
        'use4_h': 'Merged documents',
        'use4_p': 'PDFs created by combining files from different sources where the page order did not come out correctly.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Reorder Pages',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I preview pages before reordering?',
        'faq2_a': 'Yes. The tool shows thumbnails of all pages, allowing you to view content before dragging to the new position.',
        'faq3_q': 'Is page quality preserved?',
        'faq3_a': 'Yes. Rearranging only changes the order of pages in the file, without recompressing images or altering any content.',
        'faq4_q': 'Can I also delete unnecessary pages?',
        'faq4_a': 'To delete pages, use the Delete Pages tool. Rearranging is focused on reordering without removing.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Merge PDF',
        'rel2': 'Split PDF',
        'rel3': 'Delete Pages',
        'rel4': 'Extract Pages',
        'rel5': 'Rotate Pages',
        'rel6': 'Compress PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendDeletePagesArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como excluir páginas do PDF online e grátis — remova páginas sem instalar nada',
        'lead': 'Precisa remover páginas em branco, capas desnecessárias, rascunhos ou páginas confidenciais de um PDF? Esta ferramenta exclui páginas específicas em segundos, gerando um PDF limpo sem o conteúdo indesejado.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Selecione as páginas',
        'step2_sub': 'Marque as páginas que deseja excluir do documento',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando excluir páginas de um PDF é necessário',
        'seo_p1': 'PDFs frequentemente contêm páginas que não deveriam estar no documento final: páginas em branco inseridas automaticamente pelo sistema de impressão, capas internas desnecessárias, páginas de rascunho, rodapés duplicados ou seções confidenciais que não devem ser compartilhadas.',
        'seo_p2': 'Excluir páginas é mais eficiente do que dividir e remontar o documento manualmente. Com a ferramenta correta, você seleciona exatamente quais páginas remover, visualiza o resultado e faz o download do PDF ajustado em menos de um minuto.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Remover páginas em branco',
        'use1_p': 'PDFs exportados de sistemas ERP ou gerados automaticamente frequentemente têm páginas em branco entre seções.',
        'use2_h': 'Conteúdo confidencial',
        'use2_p': 'Remova seções que contêm dados pessoais, financeiros ou estratégicos antes de compartilhar o documento externamente.',
        'use3_h': 'Rascunhos e anotações',
        'use3_p': 'Exclua páginas de revisão, comentários internos ou versões preliminares que não devem constar na versão final.',
        'use4_h': 'Reduzir tamanho do arquivo',
        'use4_p': 'Remover páginas desnecessárias é uma forma eficiente de reduzir o tamanho do PDF além da compressão padrão.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Excluir Páginas',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso visualizar as páginas antes de excluir?',
        'faq2_a': 'Sim. A ferramenta exibe miniaturas de todas as páginas para que você identifique exatamente o que será removido.',
        'faq3_q': 'O arquivo original é modificado?',
        'faq3_a': 'Não. A ferramenta cria um novo arquivo com as páginas restantes. Seu documento original permanece intacto.',
        'faq4_q': 'Posso excluir múltiplas páginas de uma vez?',
        'faq4_a': 'Sim. Você pode selecionar várias páginas individuais ou intervalos e excluir tudo de uma única operação.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Dividir PDF',
        'rel2': 'Extrair Páginas',
        'rel3': 'Reorganizar',
        'rel4': 'Juntar PDF',
        'rel5': 'Comprimir PDF',
        'rel6': 'Girar Páginas',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to delete PDF pages online for free — remove pages without installing anything',
        'lead': 'Need to remove blank pages, unnecessary covers, drafts or confidential pages from a PDF? This tool deletes specific pages in seconds, generating a clean PDF without the unwanted content.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Select the pages',
        'step2_sub': 'Mark the pages you want to delete from the document',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When deleting pages from a PDF is necessary',
        'seo_p1': 'PDFs frequently contain pages that should not be in the final document: blank pages automatically inserted by the printing system, unnecessary inner covers, draft pages, duplicate footers or confidential sections that should not be shared.',
        'seo_p2': 'Deleting pages is more efficient than splitting and reassembling the document manually. With the right tool, you select exactly which pages to remove, preview the result and download the adjusted PDF in less than a minute.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Remove blank pages',
        'use1_p': 'PDFs exported from ERP systems or generated automatically frequently have blank pages between sections.',
        'use2_h': 'Confidential content',
        'use2_p': 'Remove sections containing personal, financial or strategic data before sharing the document externally.',
        'use3_h': 'Drafts and annotations',
        'use3_p': 'Delete review pages, internal comments or preliminary versions that should not appear in the final document.',
        'use4_h': 'Reduce file size',
        'use4_p': 'Removing unnecessary pages is an efficient way to reduce PDF size beyond standard compression.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Delete Pages',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I preview pages before deleting?',
        'faq2_a': 'Yes. The tool displays thumbnails of all pages so you can identify exactly what will be removed.',
        'faq3_q': 'Is the original file modified?',
        'faq3_a': 'No. The tool creates a new file with the remaining pages. Your original document remains intact.',
        'faq4_q': 'Can I delete multiple pages at once?',
        'faq4_a': 'Yes. You can select multiple individual pages or ranges and delete everything in a single operation.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Split PDF',
        'rel2': 'Extract Pages',
        'rel3': 'Reorder Pages',
        'rel4': 'Merge PDF',
        'rel5': 'Compress PDF',
        'rel6': 'Rotate Pages',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendExtractPagesArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como extrair páginas do PDF online e grátis — salve seções específicas',
        'lead': 'Precisa salvar apenas certas páginas de um PDF grande? Extraia capítulos, seções, formulários ou páginas específicas e gere um novo arquivo com exatamente o conteúdo que precisa — tudo no navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Escolha as páginas',
        'step2_sub': 'Selecione quais páginas extrair (ex: 1,3,5-8)',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'A diferença entre extrair e dividir páginas de um PDF',
        'seo_p1': 'Dividir um PDF gera múltiplos arquivos a partir de intervalos sequenciais. Extrair páginas é mais flexível: você escolhe exatamente quais páginas salvar — por exemplo, páginas 3, 7 e 15-20 de um documento de 50 páginas — sem precisar lidar com o resto.',
        'seo_p2': 'A extração é não destrutiva: o arquivo original não é modificado e você obtém um novo PDF apenas com as páginas selecionadas. Ideal para enviar ao cliente apenas a parte do relatório que lhe diz respeito, ou para extrair o formulário de um manual completo.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Relatórios parciais',
        'use1_p': 'Extraia apenas as seções relevantes de um relatório extenso para enviar ao cliente ou gestor específico.',
        'use2_h': 'Formulários embutidos',
        'use2_p': 'Muitos manuais contêm formulários no meio do documento. Extraia apenas o formulário para preencher e retornar.',
        'use3_h': 'Evidências e anexos',
        'use3_p': 'Em processos jurídicos ou auditorias, extraia páginas específicas como evidências sem expor o documento completo.',
        'use4_h': 'Capítulos de livros',
        'use4_p': 'Extraia capítulos individuais de e-books ou apostilas para leitura ou compartilhamento específico.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Extrair Páginas',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Qual a diferença entre extrair e dividir páginas?',
        'faq2_a': 'Extrair permite selecionar páginas não sequenciais (ex: 1, 5, 10-15) em um único arquivo. Dividir gera múltiplos arquivos a partir de intervalos. Use extração para seleções personalizadas.',
        'faq3_q': 'O arquivo original é alterado?',
        'faq3_a': 'Não. A extração cria um novo arquivo com as páginas selecionadas. O documento original permanece intacto.',
        'faq4_q': 'Posso extrair páginas não consecutivas?',
        'faq4_a': 'Sim. Você pode especificar qualquer combinação de páginas individuais e intervalos, como "2, 5, 8-12, 20".',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Dividir PDF',
        'rel2': 'Excluir Páginas',
        'rel3': 'Reorganizar',
        'rel4': 'Juntar PDF',
        'rel5': 'Comprimir PDF',
        'rel6': 'Numerar Páginas',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to extract PDF pages online for free — save specific sections',
        'lead': 'Need to save only certain pages from a large PDF? Extract chapters, sections, forms or specific pages and generate a new file with exactly the content you need — all in your browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Choose the pages',
        'step2_sub': 'Select which pages to extract (e.g. 1,3,5-8)',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'The difference between extracting and splitting PDF pages',
        'seo_p1': 'Splitting a PDF generates multiple files from sequential ranges. Extracting pages is more flexible: you choose exactly which pages to save — for example, pages 3, 7 and 15-20 from a 50-page document — without dealing with the rest.',
        'seo_p2': 'Extraction is non-destructive: the original file is not modified and you get a new PDF with only the selected pages. Ideal for sending the client only the relevant part of a report, or for extracting a form from a complete manual.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Partial reports',
        'use1_p': 'Extract only the relevant sections of an extensive report to send to a specific client or manager.',
        'use2_h': 'Embedded forms',
        'use2_p': 'Many manuals contain forms in the middle of the document. Extract just the form to fill in and return.',
        'use3_h': 'Evidence and attachments',
        'use3_p': 'In legal proceedings or audits, extract specific pages as evidence without exposing the full document.',
        'use4_h': 'Book chapters',
        'use4_p': 'Extract individual chapters from e-books or handbooks for specific reading or sharing.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Extract Pages',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'What is the difference between extracting and splitting pages?',
        'faq2_a': 'Extracting lets you select non-sequential pages (e.g. 1, 5, 10-15) into a single file. Splitting generates multiple files from ranges. Use extraction for custom selections.',
        'faq3_q': 'Is the original file altered?',
        'faq3_a': 'No. Extraction creates a new file with the selected pages. The original document remains intact.',
        'faq4_q': 'Can I extract non-consecutive pages?',
        'faq4_a': 'Yes. You can specify any combination of individual pages and ranges, like "2, 5, 8-12, 20".',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Split PDF',
        'rel2': 'Delete Pages',
        'rel3': 'Reorder Pages',
        'rel4': 'Merge PDF',
        'rel5': 'Compress PDF',
        'rel6': 'Page Numbers',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendAddPageNumbersArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como numerar páginas do PDF online e grátis — adicione numeração profissional',
        'lead': 'Precisa adicionar números de página a um PDF para facilitar referências, impressão ou apresentação profissional? Esta ferramenta insere numeração automática em qualquer posição — rodapé, cabeçalho, esquerda, centro ou direita.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Configure a numeração',
        'step2_sub': 'Escolha posição, estilo e página inicial',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que adicionar números de página a um PDF',
        'seo_p1': 'Documentos sem numeração de página são difíceis de referenciar em reuniões, revisões ou processos jurídicos. "Veja a página sobre contratos" é muito menos preciso do que "veja a página 15". Números de página também facilitam a impressão e montagem de documentos físicos.',
        'seo_p2': 'Relatórios, contratos, manuais, teses e qualquer documento formal que será lido por múltiplas pessoas se beneficia da numeração. A ferramenta permite personalizar posição, formato (1, i, A) e página inicial da contagem.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Relatórios corporativos',
        'use1_p': 'Relatórios de diretoria, auditoria e conformidade que precisam de numeração para referência durante apresentações.',
        'use2_h': 'Contratos e documentos legais',
        'use2_p': 'Contratos onde cada página deve ser numerada para integridade do documento e facilitar referência em disputas.',
        'use3_h': 'Teses e trabalhos acadêmicos',
        'use3_p': 'Documentos acadêmicos que seguem normas ABNT ou outras que exigem numeração de página em posição específica.',
        'use4_h': 'Manuais e apostilas',
        'use4_p': 'Manuais técnicos e materiais didáticos que precisam de numeração para que leitores naveguem pelo índice.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Numerar Páginas',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso escolher onde a numeração aparece?',
        'faq2_a': 'Sim. Você pode posicionar os números no cabeçalho ou rodapé, alinhados à esquerda, centro ou direita da página.',
        'faq3_q': 'Posso começar a numeração a partir de uma página específica?',
        'faq3_a': 'Sim. Você pode definir em qual página a numeração começa e qual é o número inicial — útil para excluir capa e sumário da contagem.',
        'faq4_q': 'A numeração altera o conteúdo original do PDF?',
        'faq4_a': 'A numeração é adicionada sobre o conteúdo existente. Certifique-se de que há espaço na área do rodapé ou cabeçalho para não sobrepor texto importante.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Marca d\'água PDF',
        'rel2': 'Reorganizar',
        'rel3': 'Juntar PDF',
        'rel4': 'Comprimir PDF',
        'rel5': 'Proteger PDF',
        'rel6': 'Assinar PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to add page numbers to a PDF online for free — professional numbering',
        'lead': 'Need to add page numbers to a PDF for easier referencing, printing or professional presentation? This tool inserts automatic numbering in any position — footer, header, left, center or right.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Configure numbering',
        'step2_sub': 'Choose position, style and starting page',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why add page numbers to a PDF',
        'seo_p1': 'Documents without page numbering are hard to reference in meetings, reviews or legal proceedings. "See the page about contracts" is much less precise than "see page 15". Page numbers also make printing and assembling physical documents easier.',
        'seo_p2': 'Reports, contracts, manuals, theses and any formal document that will be read by multiple people benefits from numbering. The tool allows customizing position, format (1, i, A) and starting page of the count.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Corporate reports',
        'use1_p': 'Board, audit and compliance reports that need numbering for reference during presentations.',
        'use2_h': 'Contracts and legal documents',
        'use2_p': 'Contracts where each page must be numbered for document integrity and easy reference in disputes.',
        'use3_h': 'Theses and academic work',
        'use3_p': 'Academic documents following ABNT or other standards requiring page numbering in a specific position.',
        'use4_h': 'Manuals and handbooks',
        'use4_p': 'Technical manuals and educational materials needing numbering so readers can navigate via the table of contents.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Page Numbers',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I choose where the numbering appears?',
        'faq2_a': 'Yes. You can position numbers in the header or footer, aligned left, center or right of the page.',
        'faq3_q': 'Can I start numbering from a specific page?',
        'faq3_a': 'Yes. You can define which page the numbering starts on and what the initial number is — useful for excluding covers and tables of contents from the count.',
        'faq4_q': 'Does numbering alter the original PDF content?',
        'faq4_a': 'Numbering is added over existing content. Make sure there is space in the footer or header area to avoid overlapping important text.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'PDF Watermark',
        'rel2': 'Reorder Pages',
        'rel3': 'Merge PDF',
        'rel4': 'Compress PDF',
        'rel5': 'Protect PDF',
        'rel6': 'Sign PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}


// ===== SEO ARTICLES — PDF TOOLS (batch 2) =====

function appendSplitPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como dividir PDF online e grátis — separe páginas sem instalar nada',
        'lead': 'Precisa separar páginas específicas de um PDF, dividir por intervalos ou criar arquivos individuais para cada seção? Esta ferramenta divide qualquer PDF em partes menores em segundos — direto no navegador, sem enviar arquivos para servidores.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Defina os intervalos',
        'step2_sub': 'Digite os números ou intervalos de páginas (ex: 1-3, 5, 8-10)',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': 'PDF 1.7',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'O que é dividir um PDF e quando você precisa disso',
        'seo_p1': 'Dividir um PDF significa separar um documento em partes menores por intervalo de páginas ou extraindo páginas avulsas. A necessidade aparece com frequência: você recebe um contrato de 50 páginas mas precisa assinar só as últimas 3; um relatório enorme precisa ser enviado em seções; ou quer extrair os boletos de um extrato bancário completo.',
        'seo_p2': 'Com uma ferramenta de divisão online o processo é preciso e preserva a qualidade original. Não há recompressão de imagens nem perda de texto pesquisável — o PDF dividido mantém a mesma qualidade do original.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Extrair páginas específicas',
        'use1_p': 'Você recebe um PDF de 200 páginas mas precisa apenas das páginas 45 a 60. Extraia exatamente o intervalo necessário.',
        'use2_h': 'Dividir por capítulos',
        'use2_p': 'Livros, manuais e relatórios longos ficam mais fáceis de compartilhar quando divididos por seção.',
        'use3_h': 'Separar documentos mesclados',
        'use3_p': 'Recebeu um PDF com vários contratos juntos? Separe cada um em arquivos independentes para assinar ou arquivar.',
        'use4_h': 'Reduzir tamanho por e-mail',
        'use4_p': 'PDFs muito grandes não passam por e-mail. Divida em partes menores para enviar dentro dos limites de anexo.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Dividir PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso dividir em várias partes ao mesmo tempo?',
        'faq2_a': 'Sim. Especifique múltiplos intervalos de uma vez — ex: "1-5, 8, 10-15" — e o sistema gera os arquivos separados automaticamente.',
        'faq3_q': 'A qualidade das páginas é mantida?',
        'faq3_a': 'Sim, completamente. As páginas são copiadas no formato vetorial original sem recompressão. Textos, imagens e fontes permanecem idênticos.',
        'faq4_q': 'O arquivo original é alterado?',
        'faq4_a': 'Não. A ferramenta cria novos arquivos a partir das páginas selecionadas. Seu arquivo original permanece intacto.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Juntar PDF',
        'rel2': 'Comprimir PDF',
        'rel3': 'Reorganizar',
        'rel4': 'Extrair Páginas',
        'rel5': 'Proteger PDF',
        'rel6': 'Remover Senha',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to split a PDF online for free — separate pages without installing anything',
        'lead': 'Need to separate specific pages from a PDF, split by ranges or create individual files for each section? This tool splits any PDF into smaller parts in seconds — directly in your browser, without sending files to servers.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Define the ranges',
        'step2_sub': 'Type page numbers or ranges (e.g. 1-3, 5, 8-10)',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Unlimited',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': 'PDF 1.7',
        'stat4_l': 'in your browser',
        'seo_h2': 'What splitting a PDF means and when you need it',
        'seo_p1': 'Splitting a PDF means separating a document into smaller parts by page range or extracting individual pages. The need comes up often: you receive a 50-page contract but only need to sign the last 3; a huge report needs to be emailed in sections; or you want to extract just the invoices from a complete bank statement.',
        'seo_p2': 'With an online splitting tool the process is precise and preserves original quality. No image recompression or loss of searchable text — the split PDF keeps the same quality as the original.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Extract specific pages',
        'use1_p': 'Receive a 200-page PDF but only need pages 45-60. Extract exactly the range you need.',
        'use2_h': 'Split by chapters',
        'use2_p': 'Long books, manuals and reports are easier to share when split by section.',
        'use3_h': 'Separate merged documents',
        'use3_p': 'Received a PDF with several contracts together? Separate each into independent files to sign or archive.',
        'use4_h': 'Reduce size for email',
        'use4_p': 'Very large PDFs do not fit in email. Split into smaller parts to stay within attachment limits.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Split PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I split into multiple parts at once?',
        'faq2_a': 'Yes. Specify multiple ranges at once — e.g. "1-5, 8, 10-15" — and the system generates the separate files automatically.',
        'faq3_q': 'Is page quality preserved?',
        'faq3_a': 'Yes, completely. Pages are copied in original vector format without recompression. Text, images and fonts remain identical.',
        'faq4_q': 'Is the original file modified?',
        'faq4_a': 'No. The tool creates new files from the selected pages. Your original file remains intact.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Merge PDF',
        'rel2': 'Compress PDF',
        'rel3': 'Reorder Pages',
        'rel4': 'Extract Pages',
        'rel5': 'Protect PDF',
        'rel6': 'Remove Password',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendPdfWatermarkArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como adicionar marca d\'água em PDF online e grátis',
        'lead': 'Precisa marcar documentos como "Confidencial", "Rascunho" ou com o nome da sua empresa? Esta ferramenta adiciona marca d\'água em texto ou imagem a qualquer PDF em segundos — sem upload para servidores.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Configure a marca',
        'step2_sub': 'Digite o texto ou selecione a imagem da marca d\'água',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que usar marca d\'água em PDFs',
        'seo_p1': 'Marca d\'água em PDF serve para identificar a origem do documento, indicar seu status (rascunho, aprovado, confidencial) ou proteger propriedade intelectual. Documentos compartilhados com marca d\'água dificultam uso não autorizado e deixam claro quem é o dono.',
        'seo_p2': 'A aplicação digital é superior à impressão com carimbo: a marca aparece em todas as páginas automaticamente, pode ser transparente para não obstruir o conteúdo, e o resultado é um arquivo PDF profissional pronto para envio.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentos confidenciais',
        'use1_p': 'Marque relatórios, contratos e propostas como "CONFIDENCIAL" antes de compartilhar externamente.',
        'use2_h': 'Versões preliminares',
        'use2_p': 'Adicione "RASCUNHO" ou "EM REVISÃO" para evitar que versões provisórias sejam usadas como finais.',
        'use3_h': 'Proteção de marca',
        'use3_p': 'Adicione o logotipo ou nome da empresa em documentos de portfólio, apresentações e materiais de marketing.',
        'use4_h': 'Documentos de revisão',
        'use4_p': 'Marque PDFs enviados para revisores com identificação do destinatário para controle de distribuição.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Marca d\'água PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso controlar a transparência da marca d\'água?',
        'faq2_a': 'Sim. Você pode ajustar a opacidade para que a marca d\'água seja visível sem obstruir o conteúdo do documento.',
        'faq3_q': 'A marca d\'água pode ser removida depois?',
        'faq3_a': 'Marcas d\'água adicionadas diretamente ao PDF são parte do conteúdo da página. Para proteção adicional, combine com senha usando a ferramenta Proteger PDF.',
        'faq4_q': 'Posso usar imagem como marca d\'água?',
        'faq4_a': 'Sim. Além de texto, você pode usar logotipos ou imagens PNG com fundo transparente como marca d\'água.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Numerar Páginas',
        'rel2': 'Proteger PDF',
        'rel3': 'Assinar PDF',
        'rel4': 'Marca d\'água',
        'rel5': 'Comprimir PDF',
        'rel6': 'Juntar PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to add a watermark to a PDF online for free',
        'lead': 'Need to mark documents as "Confidential", "Draft" or with your company name? This tool adds a text or image watermark to any PDF in seconds — without uploading to servers.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Configure the mark',
        'step2_sub': 'Enter text or select the watermark image',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why use watermarks on PDFs',
        'seo_p1': 'A PDF watermark identifies the document\'s origin, indicates its status (draft, approved, confidential) or protects intellectual property. Documents shared with a watermark discourage unauthorized use and make ownership clear.',
        'seo_p2': 'Digital application is superior to printing with a stamp: the mark appears on all pages automatically, can be transparent so it does not block content, and the result is a professional PDF file ready to send.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Confidential documents',
        'use1_p': 'Mark reports, contracts and proposals as "CONFIDENTIAL" before sharing externally.',
        'use2_h': 'Preliminary versions',
        'use2_p': 'Add "DRAFT" or "UNDER REVIEW" to prevent provisional versions from being used as finals.',
        'use3_h': 'Brand protection',
        'use3_p': 'Add the company logo or name to portfolio documents, presentations and marketing materials.',
        'use4_h': 'Review documents',
        'use4_p': 'Mark PDFs sent to reviewers with recipient identification for distribution control.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about PDF Watermark',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I control the watermark transparency?',
        'faq2_a': 'Yes. You can adjust the opacity so the watermark is visible without blocking the document content.',
        'faq3_q': 'Can the watermark be removed afterward?',
        'faq3_a': 'Watermarks added directly to the PDF are part of the page content. For additional protection, combine with a password using the Protect PDF tool.',
        'faq4_q': 'Can I use an image as a watermark?',
        'faq4_a': 'Yes. In addition to text, you can use PNG logos or images with transparent background as the watermark.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Page Numbers',
        'rel2': 'Protect PDF',
        'rel3': 'Sign PDF',
        'rel4': 'Watermark',
        'rel5': 'Compress PDF',
        'rel6': 'Merge PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendPdfReaderArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Leitor de PDF online e grátis — visualize documentos direto no navegador',
        'lead': 'Precisa abrir e ler um PDF sem instalar nada? Este leitor exibe qualquer PDF diretamente no navegador com zoom, navegação por páginas e modo tela cheia — sem plugins, sem aplicativos externos.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste seu PDF para a área de upload',
        'step2_lbl': 'Navegue pelo documento',
        'step2_sub': 'Use os controles para mudar páginas, zoom e modo de exibição',
        'step3_lbl': 'Leia ou baixe',
        'step3_sub': 'Visualize no navegador ou baixe o arquivo quando precisar',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que usar um leitor de PDF online',
        'seo_p1': 'Nem sempre você tem acesso a um leitor de PDF instalado — especialmente em computadores públicos, dispositivos de trabalho com restrições ou quando o Adobe Reader não está disponível. Um leitor online resolve isso instantaneamente, em qualquer dispositivo com navegador.',
        'seo_p2': 'Além da leitura simples, o leitor permite verificar o conteúdo de um PDF antes de baixá-lo, compartilhar um link de visualização com colaboradores ou revisar documentos recebidos sem precisar instalar software.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Visualização rápida',
        'use1_p': 'Abra e revise um PDF em segundos sem precisar instalar ou abrir um programa separado.',
        'use2_h': 'Computadores sem Adobe',
        'use2_p': 'Em ambientes corporativos ou públicos onde o Adobe Reader não está instalado, leia PDFs pelo navegador.',
        'use3_h': 'Revisão de documentos',
        'use3_p': 'Verifique o conteúdo de PDFs recebidos por e-mail antes de baixar ou abrir em outros programas.',
        'use4_h': 'Mobile e tablet',
        'use4_p': 'Leia PDFs no celular sem depender de apps específicos — funciona em qualquer navegador mobile.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Leitor PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso visualizar PDFs protegidos por senha?',
        'faq2_a': 'Para PDFs com senha de abertura, use primeiro a ferramenta Remover Senha PDF. Após desproteger, o leitor exibe normalmente.',
        'faq3_q': 'O leitor suporta PDFs grandes?',
        'faq3_a': 'Sim. O leitor carrega o documento página a página, permitindo visualização de PDFs com centenas de páginas sem travar o navegador.',
        'faq4_q': 'Posso usar o leitor para imprimir o PDF?',
        'faq4_a': 'Sim. Após abrir o PDF no leitor, use a função de impressão do navegador (Ctrl+P) para imprimir diretamente.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir PDF',
        'rel2': 'Dividir PDF',
        'rel3': 'Juntar PDF',
        'rel4': 'Proteger PDF',
        'rel5': 'PDF para JPG',
        'rel6': 'Assinar PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'Online PDF reader for free — view documents directly in your browser',
        'lead': 'Need to open and read a PDF without installing anything? This reader displays any PDF directly in the browser with zoom, page navigation and full-screen mode — no plugins, no external apps.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag your PDF to the upload area',
        'step2_lbl': 'Navigate the document',
        'step2_sub': 'Use controls to change pages, zoom and display mode',
        'step3_lbl': 'Read or download',
        'step3_sub': 'View in the browser or download the file when needed',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why use an online PDF reader',
        'seo_p1': 'You do not always have access to an installed PDF reader — especially on public computers, work devices with restrictions or when Adobe Reader is not available. An online reader solves this instantly, on any device with a browser.',
        'seo_p2': 'Beyond simple reading, the reader lets you check a PDF\'s content before downloading it, share a viewing link with collaborators or review received documents without needing to install software.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Quick viewing',
        'use1_p': 'Open and review a PDF in seconds without installing or opening a separate program.',
        'use2_h': 'Computers without Adobe',
        'use2_p': 'In corporate or public environments where Adobe Reader is not installed, read PDFs through the browser.',
        'use3_h': 'Document review',
        'use3_p': 'Check the content of PDFs received by email before downloading or opening in other programs.',
        'use4_h': 'Mobile and tablet',
        'use4_p': 'Read PDFs on your phone without depending on specific apps — works in any mobile browser.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about PDF Reader',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I view password-protected PDFs?',
        'faq2_a': 'For PDFs with an opening password, first use the Remove PDF Password tool. After unlocking, the reader displays it normally.',
        'faq3_q': 'Does the reader support large PDFs?',
        'faq3_a': 'Yes. The reader loads the document page by page, allowing viewing of PDFs with hundreds of pages without freezing the browser.',
        'faq4_q': 'Can I use the reader to print the PDF?',
        'faq4_a': 'Yes. After opening the PDF in the reader, use the browser\'s print function (Ctrl+P) to print directly.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress PDF',
        'rel2': 'Split PDF',
        'rel3': 'Merge PDF',
        'rel4': 'Protect PDF',
        'rel5': 'PDF to JPG',
        'rel6': 'Sign PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendSignPdfArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como assinar PDF online e grátis — adicione assinatura sem imprimir nada',
        'lead': 'Precisa assinar um documento PDF sem imprimir, escanear e reenviar? Esta ferramenta permite adicionar assinatura manuscrita, digitada ou com imagem diretamente no PDF — tudo no navegador, de forma rápida e segura.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Adicione a assinatura',
        'step2_sub': 'Desenhe, digite ou use imagem da sua assinatura',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'PDF assinado pronto para enviar',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que assinar PDFs digitalmente faz sentido',
        'seo_p1': 'O ciclo antiquado de imprimir, assinar à mão, escanear e enviar de volta desperdiça tempo e papel. A assinatura digital no PDF é igualmente válida em contextos informais e muito mais prática: você assina em segundos, de qualquer dispositivo, sem degradar a qualidade do documento.',
        'seo_p2': 'Para contratos com valor jurídico formal, considere plataformas de assinatura eletrônica certificada. Para documentos de uso interno, acordos informais, formulários e documentação diária, a assinatura via ferramenta online é prática, rápida e suficiente.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Contratos informais',
        'use1_p': 'Assine acordos, cartas e documentos de uso interno sem precisar imprimir ou usar certificado digital.',
        'use2_h': 'Formulários e declarações',
        'use2_p': 'Preencha e assine formulários recebidos em PDF sem converter para outros formatos.',
        'use3_h': 'Aprovações internas',
        'use3_p': 'Adicione assinatura em relatórios, solicitações e documentos internos para indicar aprovação ou revisão.',
        'use4_h': 'Correspondência profissional',
        'use4_p': 'Assine cartas, propostas e orçamentos em PDF antes de enviar por e-mail.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Assinar PDF',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A assinatura tem valor jurídico?',
        'faq2_a': 'Para documentos com valor legal formal, use plataformas com certificado ICP-Brasil. Para uso interno e acordos informais, a assinatura via imagem é amplamente aceita.',
        'faq3_q': 'Posso usar minha assinatura manuscrita escaneada?',
        'faq3_a': 'Sim. Você pode fazer upload de uma imagem PNG da sua assinatura (com fundo transparente) para inserir no PDF.',
        'faq4_q': 'A assinatura pode ser posicionada em qualquer lugar?',
        'faq4_a': 'Sim. Você pode arrastar a assinatura para a posição exata desejada em qualquer página do documento.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Proteger PDF',
        'rel2': 'Marca d\'água PDF',
        'rel3': 'Juntar PDF',
        'rel4': 'Comprimir PDF',
        'rel5': 'Remover Senha',
        'rel6': 'Leitor PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to sign a PDF online for free — add a signature without printing anything',
        'lead': 'Need to sign a PDF document without printing, scanning and sending it back? This tool lets you add a handwritten, typed or image signature directly to the PDF — all in the browser, quickly and securely.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Add the signature',
        'step2_sub': 'Draw, type or use an image of your signature',
        'step3_lbl': 'Download the result',
        'step3_sub': 'Signed PDF ready to send',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why signing PDFs digitally makes sense',
        'seo_p1': 'The old-fashioned cycle of printing, signing by hand, scanning and sending back wastes time and paper. A digital signature in the PDF is equally valid in informal contexts and much more practical: you sign in seconds, from any device, without degrading document quality.',
        'seo_p2': 'For contracts with formal legal value, consider certified electronic signature platforms. For internal documents, informal agreements, forms and daily documentation, signing via an online tool is practical, fast and sufficient.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Informal contracts',
        'use1_p': 'Sign agreements, letters and internal documents without printing or using a digital certificate.',
        'use2_h': 'Forms and declarations',
        'use2_p': 'Fill in and sign forms received as PDF without converting to other formats.',
        'use3_h': 'Internal approvals',
        'use3_p': 'Add a signature to reports, requests and internal documents to indicate approval or review.',
        'use4_h': 'Professional correspondence',
        'use4_p': 'Sign letters, proposals and quotes in PDF before sending by email.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Sign PDF',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Does the signature have legal value?',
        'faq2_a': 'For documents with formal legal value, use platforms with certified digital signatures. For internal use and informal agreements, image-based signatures are widely accepted.',
        'faq3_q': 'Can I use my scanned handwritten signature?',
        'faq3_a': 'Yes. You can upload a PNG image of your signature (with transparent background) to insert into the PDF.',
        'faq4_q': 'Can the signature be positioned anywhere?',
        'faq4_a': 'Yes. You can drag the signature to the exact desired position on any page of the document.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Protect PDF',
        'rel2': 'PDF Watermark',
        'rel3': 'Merge PDF',
        'rel4': 'Compress PDF',
        'rel5': 'Remove Password',
        'rel6': 'PDF Reader',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendRotatePagesArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como girar páginas do PDF online e grátis — corrija a orientação de páginas específicas',
        'lead': 'Precisa girar apenas algumas páginas de um PDF sem afetar as outras? Esta ferramenta permite selecionar páginas específicas e rotacionar em 90°, 180° ou 270° — sem alterar o restante do documento.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Selecione páginas e ângulo',
        'step2_sub': 'Escolha quais páginas girar e em quantos graus',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'A diferença entre girar o PDF inteiro e girar páginas específicas',
        'seo_p1': 'Girar o PDF inteiro é simples — mas e quando apenas a página 3 está de lado enquanto as outras estão corretas? Esta ferramenta resolve exatamente esse caso: você seleciona quais páginas precisam de correção e aplica a rotação somente nelas, mantendo as demais intactas.',
        'seo_p2': 'Documentos com paisagem e retrato misturados são comuns em relatórios onde tabelas largas foram inseridas em orientação diferente. Esta ferramenta corrige a mistura sem reconstruir o documento do zero.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Páginas escaneadas incorretamente',
        'use1_p': 'Corrija páginas específicas que ficaram com orientação errada no escâner sem refazer todo o documento.',
        'use2_h': 'Tabelas em paisagem',
        'use2_p': 'Documentos com páginas em paisagem misturadas com retrato precisam de correção seletiva de orientação.',
        'use3_h': 'Documentos recebidos',
        'use3_p': 'Corrija a orientação de páginas em PDFs enviados por clientes ou parceiros sem precisar solicitar o reenvio.',
        'use4_h': 'Padronização de arquivo',
        'use4_p': 'Uniformize a orientação de documentos históricos escaneados para armazenamento organizado.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Girar Páginas',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso girar apenas uma página específica?',
        'faq2_a': 'Sim. Você seleciona exatamente quais páginas girar — pode ser uma única página, várias individuais ou um intervalo.',
        'faq3_q': 'A rotação afeta a qualidade das páginas?',
        'faq3_a': 'Não. A rotação muda apenas os metadados de orientação do PDF sem recomprimir imagens ou alterar conteúdo.',
        'faq4_q': 'Posso desfazer a rotação depois?',
        'faq4_a': 'Sim. Basta processar o PDF novamente e girar as páginas no sentido contrário para retornar à orientação original.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Reorganizar',
        'rel2': 'Excluir Páginas',
        'rel3': 'Extrair Páginas',
        'rel4': 'Juntar PDF',
        'rel5': 'Comprimir PDF',
        'rel6': 'Numerar Páginas',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to rotate PDF pages online for free — fix orientation of specific pages',
        'lead': 'Need to rotate just a few pages of a PDF without affecting the others? This tool lets you select specific pages and rotate them 90°, 180° or 270° — without changing the rest of the document.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Select pages and angle',
        'step2_sub': 'Choose which pages to rotate and by how many degrees',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'The difference between rotating the whole PDF and rotating specific pages',
        'seo_p1': 'Rotating the entire PDF is simple — but what if only page 3 is sideways while the others are correct? This tool solves exactly that case: you select which pages need correction and apply the rotation only to them, keeping the rest intact.',
        'seo_p2': 'Documents with mixed landscape and portrait are common in reports where wide tables were inserted in a different orientation. This tool fixes the mix without rebuilding the document from scratch.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Incorrectly scanned pages',
        'use1_p': 'Fix specific pages that came out with the wrong orientation in the scanner without redoing the entire document.',
        'use2_h': 'Landscape tables',
        'use2_p': 'Documents with landscape pages mixed with portrait need selective orientation correction.',
        'use3_h': 'Received documents',
        'use3_p': 'Fix page orientation in PDFs sent by clients or partners without needing to request resending.',
        'use4_h': 'Archive standardization',
        'use4_p': 'Standardize orientation in historical scanned documents for organized storage.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Rotate Pages',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I rotate just one specific page?',
        'faq2_a': 'Yes. You select exactly which pages to rotate — it can be a single page, several individual ones or a range.',
        'faq3_q': 'Does rotation affect page quality?',
        'faq3_a': 'No. Rotation only changes the orientation metadata of the PDF without recompressing images or altering content.',
        'faq4_q': 'Can I undo the rotation later?',
        'faq4_a': 'Yes. Simply process the PDF again and rotate the pages in the opposite direction to return to the original orientation.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Reorder Pages',
        'rel2': 'Delete Pages',
        'rel3': 'Extract Pages',
        'rel4': 'Merge PDF',
        'rel5': 'Compress PDF',
        'rel6': 'Page Numbers',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendPdfToJpgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como converter PDF para JPG online e grátis — extraia imagens de PDFs',
        'lead': 'Precisa transformar páginas de um PDF em imagens JPG ou PNG para usar em apresentações, sites ou redes sociais? Esta ferramenta converte cada página do PDF em uma imagem de alta qualidade — direto no navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Escolha a qualidade',
        'step2_sub': 'Selecione resolução e formato de saída (JPG ou PNG)',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Imagens prontas para usar em qualquer contexto',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando converter PDF para imagem faz sentido',
        'seo_p1': 'PDFs são ótimos para documentos, mas nem sempre são o formato certo para usar em outros contextos. Apresentações do PowerPoint, posts em redes sociais, sites e apps precisam de imagens — não PDFs. A conversão para JPG ou PNG resolve essa incompatibilidade.',
        'seo_p2': 'Casos práticos: extrair a capa de um e-book para usar como thumbnail, converter slides de um relatório para inserir em apresentação, salvar certificados como imagem para publicar em perfis profissionais, ou usar páginas de um catálogo como imagens em um e-commerce.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Apresentações e slides',
        'use1_p': 'Insira páginas de relatórios PDF diretamente em PowerPoint ou Google Slides como imagens.',
        'use2_h': 'Redes sociais',
        'use2_p': 'Converta certificados, diplomas ou documentos para imagem para publicar em LinkedIn ou Instagram.',
        'use3_h': 'Sites e e-commerce',
        'use3_p': 'Use páginas de catálogos, cardápios ou especificações técnicas como imagens em páginas web.',
        'use4_h': 'Thumbnails e capas',
        'use4_p': 'Extraia a primeira página de e-books e relatórios para usar como imagem de capa ou thumbnail.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre PDF para JPG',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso escolher quais páginas converter?',
        'faq2_a': 'Sim. Você pode converter todas as páginas ou selecionar apenas as que precisa transformar em imagem.',
        'faq3_q': 'Qual a resolução das imagens geradas?',
        'faq3_a': 'Você pode escolher entre resoluções padrão (72 DPI para web) ou alta resolução (150-300 DPI para impressão).',
        'faq4_q': 'JPG ou PNG — qual devo escolher?',
        'faq4_a': 'Use JPG para fotos e documentos coloridos (menor tamanho). Use PNG quando precisar de fundo transparente ou para textos com bordas nítidas.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Imagem para PDF',
        'rel2': 'Comprimir Imagem',
        'rel3': 'Converter Imagem',
        'rel4': 'Redimensionar',
        'rel5': 'Comprimir PDF',
        'rel6': 'Remover Fundo',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to convert PDF to JPG online for free — extract images from PDFs',
        'lead': 'Need to turn PDF pages into JPG or PNG images to use in presentations, websites or social media? This tool converts each PDF page into a high-quality image — directly in your browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Choose quality',
        'step2_sub': 'Select resolution and output format (JPG or PNG)',
        'step3_lbl': 'Download the result',
        'step3_sub': 'Images ready to use in any context',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When converting PDF to image makes sense',
        'seo_p1': 'PDFs are great for documents, but not always the right format for other contexts. PowerPoint presentations, social media posts, websites and apps need images — not PDFs. Converting to JPG or PNG solves this incompatibility.',
        'seo_p2': 'Practical cases: extracting an e-book cover to use as a thumbnail, converting report slides to insert in a presentation, saving certificates as images to publish on professional profiles, or using catalog pages as images in an e-commerce store.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Presentations and slides',
        'use1_p': 'Insert PDF report pages directly into PowerPoint or Google Slides as images.',
        'use2_h': 'Social media',
        'use2_p': 'Convert certificates, diplomas or documents to images to publish on LinkedIn or Instagram.',
        'use3_h': 'Websites and e-commerce',
        'use3_p': 'Use pages from catalogs, menus or technical specifications as images on web pages.',
        'use4_h': 'Thumbnails and covers',
        'use4_p': 'Extract the first page of e-books and reports to use as a cover image or thumbnail.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about PDF to JPG',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I choose which pages to convert?',
        'faq2_a': 'Yes. You can convert all pages or select only the ones you need to turn into images.',
        'faq3_q': 'What resolution are the generated images?',
        'faq3_a': 'You can choose between standard resolutions (72 DPI for web) or high resolution (150-300 DPI for printing).',
        'faq4_q': 'JPG or PNG — which should I choose?',
        'faq4_a': 'Use JPG for photos and color documents (smaller size). Use PNG when you need a transparent background or for text with sharp edges.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Image to PDF',
        'rel2': 'Compress Image',
        'rel3': 'Convert Image',
        'rel4': 'Resize Image',
        'rel5': 'Compress PDF',
        'rel6': 'Remove Background',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendPdfToWordArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como converter PDF para Word online e grátis — edite documentos PDF',
        'lead': 'Precisa editar um documento PDF mas só tem o arquivo? Esta ferramenta converte PDF para Word (DOCX) mantendo o layout, textos e formatação — para que você possa editar e atualizar o conteúdo normalmente.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Clique ou arraste para a área de upload',
        'step2_lbl': 'Aguarde a conversão',
        'step2_sub': 'O processamento extrai texto e layout automaticamente',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo DOCX pronto para abrir no Word ou Google Docs',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando converter PDF para Word é necessário',
        'seo_p1': 'O formato PDF foi criado para ser imutável — ideal para compartilhar, mas ruim quando você precisa editar. A conversão para Word resolve isso: o texto volta a ser editável, parágrafos podem ser reorganizados e o conteúdo pode ser atualizado sem recriar o documento do zero.',
        'seo_p2': 'A qualidade da conversão depende do tipo de PDF: documentos com texto real (não escaneados) convertem com alta fidelidade. PDFs de scans precisam de OCR para extrair o texto — nesse caso, use a ferramenta Extrair Texto (OCR) antes.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Editar contratos recebidos',
        'use1_p': 'Recebeu um contrato em PDF mas precisa propor alterações? Converta, edite e salve como novo PDF.',
        'use2_h': 'Atualizar relatórios',
        'use2_p': 'Relatórios periódicos que chegam em PDF mas precisam de atualização de dados ou formatação.',
        'use3_h': 'Reutilizar conteúdo',
        'use3_p': 'Extraia texto de PDFs para reutilizar em outros documentos sem redigitar todo o conteúdo manualmente.',
        'use4_h': 'Modelos e formulários',
        'use4_p': 'Transforme formulários PDF em documentos Word editáveis para adaptar e reutilizar como modelos.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre PDF para Word',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A formatação é mantida na conversão?',
        'faq2_a': 'Para PDFs com texto digital, a formatação básica é preservada. Layouts complexos com múltiplas colunas ou elementos gráficos podem precisar de ajustes manuais.',
        'faq3_q': 'Funciona com PDFs escaneados?',
        'faq3_a': 'PDFs de scan contêm imagens, não texto. Para extrair texto de scans, use primeiro a ferramenta OCR para tornar o conteúdo pesquisável.',
        'faq4_q': 'O arquivo Word gerado pode ser editado normalmente?',
        'faq4_a': 'Sim. O DOCX gerado é um arquivo Word padrão, compatível com Microsoft Word, LibreOffice e Google Docs.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'PDF para JPG',
        'rel2': 'Comprimir PDF',
        'rel3': 'Juntar PDF',
        'rel4': 'Dividir PDF',
        'rel5': 'OCR',
        'rel6': 'Proteger PDF',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to convert PDF to Word online for free — edit PDF documents',
        'lead': 'Need to edit a PDF document but only have the file? This tool converts PDF to Word (DOCX) maintaining the layout, text and formatting — so you can edit and update the content normally.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Click or drag to the upload area',
        'step2_lbl': 'Wait for conversion',
        'step2_sub': 'Processing extracts text and layout automatically',
        'step3_lbl': 'Download the result',
        'step3_sub': 'DOCX file ready to open in Word or Google Docs',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When converting PDF to Word is necessary',
        'seo_p1': 'The PDF format was created to be immutable — ideal for sharing, but bad when you need to edit. Conversion to Word solves this: text becomes editable again, paragraphs can be rearranged and content can be updated without recreating the document from scratch.',
        'seo_p2': 'Conversion quality depends on the PDF type: documents with real text (not scanned) convert with high fidelity. Scanned PDFs need OCR to extract text — in that case, use the Extract Text (OCR) tool first.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Edit received contracts',
        'use1_p': 'Received a contract as PDF but need to propose changes? Convert, edit and save as a new PDF.',
        'use2_h': 'Update reports',
        'use2_p': 'Periodic reports that arrive as PDF but need data or formatting updates.',
        'use3_h': 'Reuse content',
        'use3_p': 'Extract text from PDFs to reuse in other documents without retyping all the content manually.',
        'use4_h': 'Templates and forms',
        'use4_p': 'Transform PDF forms into editable Word documents to adapt and reuse as templates.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about PDF to Word',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Is formatting preserved in the conversion?',
        'faq2_a': 'For PDFs with digital text, basic formatting is preserved. Complex layouts with multiple columns or graphic elements may need manual adjustments.',
        'faq3_q': 'Does it work with scanned PDFs?',
        'faq3_a': 'Scanned PDFs contain images, not text. To extract text from scans, first use the OCR tool to make the content searchable.',
        'faq4_q': 'Can the generated Word file be edited normally?',
        'faq4_a': 'Yes. The generated DOCX is a standard Word file, compatible with Microsoft Word, LibreOffice and Google Docs.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'PDF to JPG',
        'rel2': 'Compress PDF',
        'rel3': 'Merge PDF',
        'rel4': 'Split PDF',
        'rel5': 'OCR',
        'rel6': 'Protect PDF',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}


// ===== SEO ARTICLES — IMG TOOLS (batch 3) =====

function appendCompressImgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como comprimir imagem online e grátis — reduza o tamanho sem perder qualidade visível',
        'lead': 'Foto grande demais para enviar por WhatsApp, e-mail ou fazer upload? Esta ferramenta comprime JPG, PNG e WebP preservando a qualidade visual — tudo processado no navegador, sem enviar suas fotos para nenhum servidor.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione JPG, PNG ou WebP (múltiplas imagens aceitas)',
        'step2_lbl': 'Ajuste a qualidade',
        'step2_sub': 'Escolha o nível de compressão desejado',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': '80%',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 2s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': 'JPG/PNG',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que comprimir imagens e quando isso faz diferença',
        'seo_p1': 'Câmeras modernas e smartphones geram fotos com 3-10 MB ou mais. Essas imagens são ótimas para impressão, mas pesadas demais para uso digital. Uma foto de 8 MB comprimida para 800 KB tem aparência praticamente idêntica na tela, mas carrega 10x mais rápido em sites e passa facilmente pelos limites de upload.',
        'seo_p2': 'E-commerce, blogs, portfólios e sistemas de gestão têm limites de upload. Comprimir imagens antes de enviar é uma prática essencial para desenvolvedores, designers, fotógrafos e qualquer pessoa que trabalha com imagens digitalmente.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Sites e e-commerce',
        'use1_p': 'Imagens otimizadas carregam mais rápido, melhoram o SEO e reduzem o bounce rate em lojas online.',
        'use2_h': 'Envio por WhatsApp e e-mail',
        'use2_p': 'Comprima fotos para enviar dentro dos limites de tamanho de apps de mensagens e servidores de e-mail.',
        'use3_h': 'Portfólios e redes sociais',
        'use3_p': 'Imagens otimizadas para web mantêm qualidade visual enquanto reduzem o tempo de carregamento do perfil.',
        'use4_h': 'Sistemas com limite de upload',
        'use4_p': 'Portais de RH, sistemas governamentais e plataformas de concurso frequentemente têm limite de 1-2 MB por imagem.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Comprimir Imagem',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Quanto posso reduzir sem perder qualidade visível?',
        'faq2_a': 'Para fotos JPG, uma compressão de 70-80% de qualidade reduz o arquivo em 60-80% com diferença quase imperceptível. Teste diferentes níveis para encontrar o equilíbrio ideal.',
        'faq3_q': 'Funciona com PNG transparente?',
        'faq3_a': 'Sim. PNGs com fundo transparente são comprimidos preservando a transparência (canal alfa).',
        'faq4_q': 'Posso comprimir várias imagens de uma vez?',
        'faq4_a': 'Sim. Selecione múltiplos arquivos e todas serão comprimidas em lote, com download individual ou em ZIP.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Redimensionar',
        'rel2': 'Converter Imagem',
        'rel3': 'Imagem para PDF',
        'rel4': 'Remover Fundo',
        'rel5': 'Marca d\'água',
        'rel6': 'Filtros',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to compress images online for free — reduce size without visible quality loss',
        'lead': 'Photo too large to send via WhatsApp, email or upload? This tool compresses JPG, PNG and WebP while preserving visual quality — all processed in the browser, without sending your photos to any server.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select JPG, PNG or WebP (multiple images accepted)',
        'step2_lbl': 'Adjust quality',
        'step2_sub': 'Choose the desired compression level',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': '80%',
        'stat1_l': 'uses per day',
        'stat2_v': '< 2s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': 'JPG/PNG',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why compress images and when it makes a difference',
        'seo_p1': 'Modern cameras and smartphones generate photos of 3-10 MB or more. These images are great for printing but too heavy for digital use. An 8 MB photo compressed to 800 KB looks virtually identical on screen but loads 10x faster on websites and easily passes upload limits.',
        'seo_p2': 'E-commerce, blogs, portfolios and management systems have upload limits. Compressing images before sending is an essential practice for developers, designers, photographers and anyone who works with images digitally.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Websites and e-commerce',
        'use1_p': 'Optimized images load faster, improve SEO and reduce bounce rate in online stores.',
        'use2_h': 'WhatsApp and email sending',
        'use2_p': 'Compress photos to send within the size limits of messaging apps and email servers.',
        'use3_h': 'Portfolios and social media',
        'use3_p': 'Web-optimized images maintain visual quality while reducing profile loading time.',
        'use4_h': 'Systems with upload limits',
        'use4_p': 'HR portals, government systems and contest platforms frequently have a 1-2 MB limit per image.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Compress Image',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'How much can I reduce without visible quality loss?',
        'faq2_a': 'For JPG photos, 70-80% quality compression reduces the file by 60-80% with almost imperceptible difference. Test different levels to find the ideal balance.',
        'faq3_q': 'Does it work with transparent PNG?',
        'faq3_a': 'Yes. PNGs with transparent backgrounds are compressed while preserving transparency (alpha channel).',
        'faq4_q': 'Can I compress multiple images at once?',
        'faq4_a': 'Yes. Select multiple files and all will be compressed in batch, with individual or ZIP download.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Resize Image',
        'rel2': 'Convert Image',
        'rel3': 'Image to PDF',
        'rel4': 'Remove Background',
        'rel5': 'Watermark',
        'rel6': 'Filters',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendResizeImgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como redimensionar imagem online e grátis — ajuste dimensões sem instalar nada',
        'lead': 'Precisa ajustar as dimensões de uma foto para um tamanho específico? Esta ferramenta redimensiona imagens em pixels, porcentagem ou para formatos predefinidos — preservando proporção ou com dimensões exatas.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem que deseja redimensionar',
        'step2_lbl': 'Defina as dimensões',
        'step2_sub': 'Informe largura e altura em pixels ou porcentagem',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando redimensionar imagens é necessário',
        'seo_p1': 'Cada plataforma digital tem requisitos específicos de tamanho de imagem: foto de perfil do LinkedIn (400x400px), thumbnail do YouTube (1280x720px), banner do Facebook (820x312px). Usar imagens nas dimensões certas melhora a apresentação e evita distorções automáticas pela plataforma.',
        'seo_p2': 'Além de redes sociais, sistemas internos, lojas virtuais e portais de documentação exigem imagens em tamanhos específicos. Redimensionar manualmente no Photoshop para cada caso é trabalhoso — uma ferramenta online resolve em segundos.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Redes sociais',
        'use1_p': 'Ajuste imagens para os tamanhos exatos de cada plataforma: Instagram, LinkedIn, Twitter, Facebook.',
        'use2_h': 'Thumbnails e banners',
        'use2_p': 'Gere versões das imagens nos tamanhos exatos exigidos por sistemas de CMS, YouTube ou e-commerce.',
        'use3_h': 'Documentos e formulários',
        'use3_p': 'Sistemas de cadastro e portais exigem fotos em dimensões específicas — redimensione antes de enviar.',
        'use4_h': 'Otimização web',
        'use4_p': 'Imagens menores carregam mais rápido. Redimensione antes de comprimir para máxima eficiência.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Redimensionar',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A proporção da imagem é mantida?',
        'faq2_a': 'Sim por padrão. Você pode ativar o modo de dimensões livres se precisar de proporção diferente, mas isso pode distorcer a imagem.',
        'faq3_q': 'Posso redimensionar por porcentagem?',
        'faq3_a': 'Sim. Informe a porcentagem desejada — ex: 50% reduz tanto largura quanto altura à metade.',
        'faq4_q': 'A qualidade é mantida ao ampliar?',
        'faq4_a': 'Ampliar imagens além da resolução original causa perda de nitidez. Para ampliar com IA, use a ferramenta Ampliar Imagem (IA).',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Converter Imagem',
        'rel3': 'Imagem para PDF',
        'rel4': 'Recortar',
        'rel5': 'Remover Fundo',
        'rel6': 'Marca d\'água',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to resize images online for free — adjust dimensions without installing anything',
        'lead': 'Need to adjust a photo\'s dimensions to a specific size? This tool resizes images in pixels, percentage or preset formats — preserving aspect ratio or with exact dimensions.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image you want to resize',
        'step2_lbl': 'Set dimensions',
        'step2_sub': 'Enter width and height in pixels or percentage',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When resizing images is necessary',
        'seo_p1': 'Every digital platform has specific image size requirements: LinkedIn profile photo (400x400px), YouTube thumbnail (1280x720px), Facebook banner (820x312px). Using images in the correct dimensions improves presentation and prevents automatic distortion by the platform.',
        'seo_p2': 'Beyond social media, internal systems, online stores and documentation portals require images in specific sizes. Manually resizing in Photoshop for each case is time-consuming — an online tool resolves it in seconds.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Social media',
        'use1_p': 'Adjust images to the exact sizes of each platform: Instagram, LinkedIn, Twitter, Facebook.',
        'use2_h': 'Thumbnails and banners',
        'use2_p': 'Generate image versions at the exact sizes required by CMS systems, YouTube or e-commerce.',
        'use3_h': 'Documents and forms',
        'use3_p': 'Registration systems and portals require photos in specific dimensions — resize before sending.',
        'use4_h': 'Web optimization',
        'use4_p': 'Smaller images load faster. Resize before compressing for maximum efficiency.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Resize Image',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Is the image aspect ratio preserved?',
        'faq2_a': 'Yes by default. You can enable free dimensions mode if you need a different ratio, but this may distort the image.',
        'faq3_q': 'Can I resize by percentage?',
        'faq3_a': 'Yes. Enter the desired percentage — e.g. 50% reduces both width and height by half.',
        'faq4_q': 'Is quality maintained when enlarging?',
        'faq4_a': 'Enlarging images beyond their original resolution causes loss of sharpness. To enlarge with AI, use the AI Image Upscaler tool.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Convert Image',
        'rel3': 'Image to PDF',
        'rel4': 'Crop Image',
        'rel5': 'Remove Background',
        'rel6': 'Watermark',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendConvertImgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como converter imagem online e grátis — JPG, PNG, WebP, BMP e mais',
        'lead': 'Precisa converter uma imagem de JPG para PNG, WebP para JPG, ou qualquer outro formato? Esta ferramenta converte entre os principais formatos de imagem em segundos — sem instalar nada, direto no navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem no formato atual',
        'step2_lbl': 'Escolha o formato',
        'step2_sub': 'Selecione JPG, PNG, WebP, BMP ou outro formato de destino',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que converter imagens entre formatos',
        'seo_p1': 'Cada formato de imagem tem vantagens específicas: JPG é menor e ideal para fotos; PNG suporta transparência e é melhor para logos e ícones; WebP combina boa qualidade com tamanho pequeno e é o padrão moderno para web; BMP e TIFF são preferidos em contextos profissionais e de impressão.',
        'seo_p2': 'A necessidade de conversão surge quando o sistema não aceita o formato enviado, quando você precisa de transparência (PNG) e só tem JPG, ou quando um cliente pede o logo em formato específico. A conversão online resolve isso sem abrir editores pesados.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'JPG para PNG',
        'use1_p': 'Converta fotos para PNG quando precisar de fundo transparente ou qualidade sem perdas.',
        'use2_h': 'PNG para WebP',
        'use2_p': 'Reduza o tamanho de imagens de sites convertendo para WebP, o formato moderno recomendado pelo Google.',
        'use3_h': 'WebP para JPG',
        'use3_p': 'Converta imagens WebP (comuns em downloads de sites) para JPG compatível com qualquer programa.',
        'use4_h': 'BMP e TIFF',
        'use4_p': 'Converta formatos não comprimidos para uso web ou converta imagens web para formatos profissionais de impressão.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Converter Imagem',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A qualidade é mantida na conversão?',
        'faq2_a': 'Depende do destino: converter para PNG ou TIFF não perde qualidade. Converter para JPG aplica compressão — configure a qualidade desejada.',
        'faq3_q': 'Posso converter PNG com transparência para JPG?',
        'faq3_a': 'Sim, mas o JPG não suporta transparência — a área transparente será substituída por fundo branco.',
        'faq4_q': 'Quantos arquivos posso converter de uma vez?',
        'faq4_a': 'Você pode selecionar múltiplos arquivos e todos serão convertidos em lote para o mesmo formato de destino.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Redimensionar',
        'rel3': 'SVG para PNG',
        'rel4': 'Imagem para PDF',
        'rel5': 'Remover Fundo',
        'rel6': 'Marca d\'água',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to convert images online for free — JPG, PNG, WebP, BMP and more',
        'lead': 'Need to convert an image from JPG to PNG, WebP to JPG, or any other format? This tool converts between the main image formats in seconds — without installing anything, directly in the browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image in its current format',
        'step2_lbl': 'Choose the format',
        'step2_sub': 'Select JPG, PNG, WebP, BMP or another target format',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why convert images between formats',
        'seo_p1': 'Each image format has specific advantages: JPG is smaller and ideal for photos; PNG supports transparency and is better for logos and icons; WebP combines good quality with small size and is the modern web standard; BMP and TIFF are preferred in professional and printing contexts.',
        'seo_p2': 'The need for conversion arises when a system does not accept the submitted format, when you need transparency (PNG) but only have JPG, or when a client asks for the logo in a specific format. Online conversion resolves this without opening heavy editors.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'JPG to PNG',
        'use1_p': 'Convert photos to PNG when you need a transparent background or lossless quality.',
        'use2_h': 'PNG to WebP',
        'use2_p': 'Reduce website image size by converting to WebP, the modern format recommended by Google.',
        'use3_h': 'WebP to JPG',
        'use3_p': 'Convert WebP images (common in website downloads) to JPG compatible with any program.',
        'use4_h': 'BMP and TIFF',
        'use4_p': 'Convert uncompressed formats for web use or convert web images to professional printing formats.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Convert Image',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Is quality maintained in the conversion?',
        'faq2_a': 'It depends on the target: converting to PNG or TIFF does not lose quality. Converting to JPG applies compression — configure the desired quality.',
        'faq3_q': 'Can I convert transparent PNG to JPG?',
        'faq3_a': 'Yes, but JPG does not support transparency — the transparent area will be replaced with a white background.',
        'faq4_q': 'How many files can I convert at once?',
        'faq4_a': 'You can select multiple files and all will be converted in batch to the same target format.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Resize Image',
        'rel3': 'SVG to PNG',
        'rel4': 'Image to PDF',
        'rel5': 'Remove Background',
        'rel6': 'Watermark',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendFiltersImgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como aplicar filtros em imagem online e grátis — edite fotos sem instalar nada',
        'lead': 'Precisa ajustar brilho, contraste, saturação ou aplicar filtros estilizados em uma foto? Esta ferramenta de edição visual funciona direto no navegador — sem Photoshop, sem apps, com resultado profissional.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a foto que deseja editar',
        'step2_lbl': 'Aplique os filtros',
        'step2_sub': 'Ajuste brilho, contraste, saturação e outros parâmetros',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'O que são filtros de imagem e quando usar',
        'seo_p1': 'Filtros de imagem são ajustes que transformam a aparência de uma foto sem alterar seu conteúdo: brilho para iluminar fotos escuras, contraste para realçar detalhes, saturação para cores mais vivas, nitidez para imagens desfocadas. Filtros artísticos como preto e branco, sépia ou vintage criam estilos visuais específicos.',
        'seo_p2': 'Uso profissional: fotógrafos ajustam exposição de fotos mal iluminadas; designers padronizam aparência de imagens de produtos; profissionais de marketing criam consistência visual em posts de redes sociais. Tudo isso sem precisar de software pago.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Correção de exposição',
        'use1_p': 'Salve fotos sub ou superexpostas ajustando brilho e contraste para resultado natural.',
        'use2_h': 'Padronização de produtos',
        'use2_p': 'Uniformize aparência de fotos de produtos de e-commerce para consistência visual no catálogo.',
        'use3_h': 'Efeitos artísticos',
        'use3_p': 'Converta para preto e branco, sépia ou aplique outros efeitos para identidade visual específica.',
        'use4_h': 'Redes sociais',
        'use4_p': 'Crie consistência visual nos seus posts ajustando sempre os mesmos parâmetros de cor e saturação.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Filtros',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Os filtros são aplicados de forma destrutiva?',
        'faq2_a': 'Não. Você pode ajustar os filtros antes de baixar. O arquivo original não é modificado — você baixa apenas a versão editada.',
        'faq3_q': 'Posso desfazer os ajustes antes de baixar?',
        'faq3_a': 'Sim. Enquanto não fizer o download, você pode redefinir os filtros para os valores originais a qualquer momento.',
        'faq4_q': 'A qualidade da imagem é mantida?',
        'faq4_a': 'Sim. Os ajustes são feitos preservando a resolução original. Você escolhe a qualidade de saída antes de baixar.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Redimensionar',
        'rel3': 'Recortar',
        'rel4': 'Girar Imagem',
        'rel5': 'Remover Fundo',
        'rel6': 'Marca d\'água',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to apply image filters online for free — edit photos without installing anything',
        'lead': 'Need to adjust brightness, contrast, saturation or apply stylized filters to a photo? This visual editing tool works directly in the browser — no Photoshop, no apps, with professional results.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the photo you want to edit',
        'step2_lbl': 'Apply filters',
        'step2_sub': 'Adjust brightness, contrast, saturation and other parameters',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'What image filters are and when to use them',
        'seo_p1': 'Image filters are adjustments that transform the appearance of a photo without altering its content: brightness to lighten dark photos, contrast to enhance details, saturation for more vivid colors, sharpness for blurry images. Artistic filters like black and white, sepia or vintage create specific visual styles.',
        'seo_p2': 'Professional use: photographers adjust exposure of poorly lit photos; designers standardize the appearance of product images; marketing professionals create visual consistency in social media posts. All without needing paid software.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Exposure correction',
        'use1_p': 'Save under or overexposed photos by adjusting brightness and contrast for a natural result.',
        'use2_h': 'Product standardization',
        'use2_p': 'Standardize the appearance of e-commerce product photos for visual consistency in the catalog.',
        'use3_h': 'Artistic effects',
        'use3_p': 'Convert to black and white, sepia or apply other effects for specific visual identity.',
        'use4_h': 'Social media',
        'use4_p': 'Create visual consistency in your posts by always adjusting the same color and saturation parameters.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Filters',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Are filters applied destructively?',
        'faq2_a': 'No. You can adjust filters before downloading. The original file is not modified — you only download the edited version.',
        'faq3_q': 'Can I undo adjustments before downloading?',
        'faq3_a': 'Yes. As long as you have not downloaded, you can reset filters to original values at any time.',
        'faq4_q': 'Is image quality maintained?',
        'faq4_a': 'Yes. Adjustments are made preserving the original resolution. You choose the output quality before downloading.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Resize Image',
        'rel3': 'Crop Image',
        'rel4': 'Rotate Image',
        'rel5': 'Remove Background',
        'rel6': 'Watermark',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgWatermarkArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como adicionar marca d\'água em imagem online e grátis',
        'lead': 'Quer proteger suas fotos com marca d\'água ou identificar imagens com nome, logo ou copyright? Esta ferramenta adiciona texto ou imagem como marca d\'água em JPG e PNG — no navegador, sem enviar para servidores.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem que deseja marcar',
        'step2_lbl': 'Configure a marca',
        'step2_sub': 'Digite texto ou faça upload do logo, ajuste posição e transparência',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que usar marca d\'água em imagens',
        'seo_p1': 'Fotógrafos, designers e criadores de conteúdo usam marca d\'água para proteger seu trabalho contra uso não autorizado. Quando a imagem circula na internet com a marca, a autoria fica clara e o roubo de conteúdo é dificultado. Empresas adicionam logo em imagens de produtos para reforço de marca.',
        'seo_p2': 'A marca d\'água também é usada para identificar provas d\'água em amostras enviadas a clientes — o cliente vê o trabalho, mas não pode usar sem pagar. Uma transparência adequada permite ver o conteúdo sem tornar a marca intrusiva.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Fotografia profissional',
        'use1_p': 'Proteja fotos enviadas para revisão de clientes com marca d\'água discreta do seu nome ou estúdio.',
        'use2_h': 'Identidade de marca',
        'use2_p': 'Adicione logo em imagens de produtos para reforçar a marca quando as imagens circulam nas redes.',
        'use3_h': 'Conteúdo digital',
        'use3_p': 'Criadores de cursos, e-books e materiais digitais adicionam marca d\'água para dificultar cópia não autorizada.',
        'use4_h': 'Provas para aprovação',
        'use4_p': 'Envie amostras com marca d\'água para aprovação do cliente antes de liberar os arquivos finais limpos.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Marca d\'água',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso controlar a posição da marca d\'água?',
        'faq2_a': 'Sim. Escolha entre posições predefinidas (canto, centro) ou arraste para posicionar exatamente onde deseja.',
        'faq3_q': 'A marca d\'água pode ser removida?',
        'faq3_a': 'Uma marca d\'água bem posicionada é difícil de remover sem degradar a imagem. Para proteção máxima, coloque-a sobre áreas de conteúdo importante.',
        'faq4_q': 'Posso adicionar marca d\'água em várias imagens de uma vez?',
        'faq4_a': 'Sim. Selecione múltiplas imagens e a mesma marca d\'água será aplicada em todas.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Marca d\'água PDF',
        'rel2': 'Carimbo',
        'rel3': 'Comprimir Imagem',
        'rel4': 'Redimensionar',
        'rel5': 'Remover Fundo',
        'rel6': 'Girar Imagem',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to add a watermark to images online for free',
        'lead': 'Want to protect your photos with a watermark or identify images with a name, logo or copyright? This tool adds text or image watermarks to JPG and PNG — in the browser, without uploading to servers.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image you want to mark',
        'step2_lbl': 'Configure the mark',
        'step2_sub': 'Enter text or upload the logo, adjust position and transparency',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why use watermarks on images',
        'seo_p1': 'Photographers, designers and content creators use watermarks to protect their work against unauthorized use. When the image circulates online with the mark, authorship is clear and content theft is discouraged. Companies add logos to product images for brand reinforcement.',
        'seo_p2': 'Watermarks are also used to identify draft proofs sent to clients — the client sees the work but cannot use it without paying. Appropriate transparency allows seeing the content without making the mark intrusive.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Professional photography',
        'use1_p': 'Protect photos sent for client review with a subtle watermark of your name or studio.',
        'use2_h': 'Brand identity',
        'use2_p': 'Add a logo to product images to reinforce the brand when images circulate on social networks.',
        'use3_h': 'Digital content',
        'use3_p': 'Course creators, e-books and digital materials add watermarks to make unauthorized copying harder.',
        'use4_h': 'Approval proofs',
        'use4_p': 'Send watermarked samples for client approval before releasing the final clean files.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Watermark',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I control the watermark position?',
        'faq2_a': 'Yes. Choose from preset positions (corner, center) or drag to position exactly where you want.',
        'faq3_q': 'Can the watermark be removed?',
        'faq3_a': 'A well-positioned watermark is difficult to remove without degrading the image. For maximum protection, place it over areas of important content.',
        'faq4_q': 'Can I add a watermark to multiple images at once?',
        'faq4_a': 'Yes. Select multiple images and the same watermark will be applied to all.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'PDF Watermark',
        'rel2': 'Stamp',
        'rel3': 'Compress Image',
        'rel4': 'Resize Image',
        'rel5': 'Remove Background',
        'rel6': 'Rotate Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgRotateArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como girar imagem online e grátis — rotacione fotos sem instalar nada',
        'lead': 'Foto tirada na orientação errada? Precisa girar uma imagem 90°, 180° ou espelhar horizontalmente? Esta ferramenta rotaciona qualquer imagem em segundos — JPG, PNG, WebP e mais.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem que deseja girar',
        'step2_lbl': 'Escolha o ângulo',
        'step2_sub': 'Gire 90° para a direita, 90° para a esquerda, 180° ou espelhe',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando é necessário girar uma imagem',
        'seo_p1': 'Fotos tiradas com smartphone frequentemente ficam na orientação incorreta quando abertas no computador — especialmente quando o app de câmera não salva corretamente os metadados EXIF de rotação. Imagens de documentos digitalizados também costumam precisar de rotação para ficarem legíveis.',
        'seo_p2': 'Além da correção de orientação, a rotação é usada em design para criar composições, em apresentações para adaptar imagens horizontais a layouts verticais, e em documentação técnica onde diagramas precisam de orientação específica.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Correção de fotos',
        'use1_p': 'Corrija a orientação de fotos tiradas com celular que aparecem deitadas no computador.',
        'use2_h': 'Documentos escaneados',
        'use2_p': 'Corrija a orientação de páginas digitalizadas para ficarem legíveis na posição correta.',
        'use3_h': 'Design e criação',
        'use3_p': 'Gire imagens para criar composições visuais ou adaptar elementos a layouts específicos.',
        'use4_h': 'Espelhamento',
        'use4_p': 'Crie versão espelhada de logos, ilustrações ou fotos para uso em designs simétricos.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Girar Imagem',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A qualidade da imagem é mantida ao girar?',
        'faq2_a': 'Sim. A rotação não recomprime nem altera os pixels da imagem. A qualidade original é mantida.',
        'faq3_q': 'Posso girar em ângulos personalizados?',
        'faq3_a': 'A ferramenta oferece rotações padrão de 90°, 180° e 270°. Para ângulos arbitrários use a ferramenta de filtros com controle de rotação livre.',
        'faq4_q': 'Posso espelhar a imagem horizontalmente ou verticalmente?',
        'faq4_a': 'Sim. O espelhamento horizontal (flip) e vertical (flop) está disponível além das rotações padrão.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Redimensionar',
        'rel3': 'Recortar',
        'rel4': 'Converter Imagem',
        'rel5': 'Marca d\'água',
        'rel6': 'Filtros',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to rotate images online for free — rotate photos without installing anything',
        'lead': 'Photo taken in the wrong orientation? Need to rotate an image 90°, 180° or mirror it horizontally? This tool rotates any image in seconds — JPG, PNG, WebP and more.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image you want to rotate',
        'step2_lbl': 'Choose the angle',
        'step2_sub': 'Rotate 90° right, 90° left, 180° or mirror',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When you need to rotate an image',
        'seo_p1': 'Photos taken with smartphones frequently end up in the wrong orientation when opened on a computer — especially when the camera app does not correctly save the EXIF rotation metadata. Scanned document images also often need rotation to be readable.',
        'seo_p2': 'Beyond orientation correction, rotation is used in design to create compositions, in presentations to adapt horizontal images to vertical layouts, and in technical documentation where diagrams need specific orientation.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Photo correction',
        'use1_p': 'Fix the orientation of phone photos that appear sideways on the computer.',
        'use2_h': 'Scanned documents',
        'use2_p': 'Fix the orientation of digitized pages to make them readable in the correct position.',
        'use3_h': 'Design and creation',
        'use3_p': 'Rotate images to create visual compositions or adapt elements to specific layouts.',
        'use4_h': 'Mirroring',
        'use4_p': 'Create a mirrored version of logos, illustrations or photos for use in symmetric designs.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Rotate Image',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Is image quality maintained when rotating?',
        'faq2_a': 'Yes. Rotation does not recompress or alter the image pixels. Original quality is maintained.',
        'faq3_q': 'Can I rotate at custom angles?',
        'faq3_a': 'The tool offers standard rotations of 90°, 180° and 270°. For arbitrary angles use the filters tool with free rotation control.',
        'faq4_q': 'Can I mirror the image horizontally or vertically?',
        'faq4_a': 'Yes. Horizontal (flip) and vertical (flop) mirroring is available in addition to standard rotations.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Resize Image',
        'rel3': 'Crop Image',
        'rel4': 'Convert Image',
        'rel5': 'Watermark',
        'rel6': 'Filters',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgCropArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como recortar imagem online e grátis — corte precisamente sem instalar nada',
        'lead': 'Precisa remover bordas, focar em um rosto, recortar para proporção específica ou eliminar elementos indesejados de uma foto? Esta ferramenta de corte funciona direto no navegador com seleção visual precisa.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem que deseja recortar',
        'step2_lbl': 'Selecione a área',
        'step2_sub': 'Arraste para definir a região de corte com precisão',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando e por que recortar imagens',
        'seo_p1': 'O recorte é uma das edições mais básicas e frequentes em fotografia e design. Eliminar espaço vazio nas bordas, centralizar o sujeito da foto, ajustar a proporção para requisitos de plataforma ou remover elementos distraidores do fundo — tudo resolvido com um bom recorte.',
        'seo_p2': 'Casos profissionais: recortar foto de produto para enquadramento quadrado (Instagram), cortar retrato para proporção de documento, extrair um detalhe específico de uma imagem grande, ou ajustar foto para caber em área específica de um layout.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Fotos de perfil',
        'use1_p': 'Recorte retratos para as proporções exatas de foto de perfil — quadrado para Instagram, 4:5 para LinkedIn.',
        'use2_h': 'Fotos de produtos',
        'use2_p': 'Enquadre produtos com espaço uniforme ao redor para consistência visual em catálogos e lojas.',
        'use3_h': 'Documentos e formulários',
        'use3_p': 'Recorte fotos para as dimensões exatas de campos de formulário ou documentos oficiais.',
        'use4_h': 'Extração de detalhes',
        'use4_p': 'Destaque um rosto, produto ou elemento específico de uma foto panorâmica ou de grupo.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Recortar',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso usar proporções predefinidas?',
        'faq2_a': 'Sim. Além do recorte livre, você pode selecionar proporções como 1:1, 4:3, 16:9, 3:4 para uso específico em plataformas.',
        'faq3_q': 'A qualidade da área recortada é mantida?',
        'faq3_a': 'Sim. O recorte não recomprime a imagem — a área selecionada mantém a resolução original.',
        'faq4_q': 'Posso definir as coordenadas de corte manualmente?',
        'faq4_a': 'Sim. Além da seleção visual, você pode inserir as coordenadas exatas (x, y, largura, altura) para corte preciso.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Redimensionar',
        'rel2': 'Comprimir Imagem',
        'rel3': 'Girar Imagem',
        'rel4': 'Remover Fundo',
        'rel5': 'Marca d\'água',
        'rel6': 'Converter Imagem',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to crop images online for free — cut precisely without installing anything',
        'lead': 'Need to remove borders, focus on a face, crop to a specific ratio or eliminate unwanted elements from a photo? This cropping tool works directly in the browser with precise visual selection.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image you want to crop',
        'step2_lbl': 'Select the area',
        'step2_sub': 'Drag to define the crop region precisely',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When and why to crop images',
        'seo_p1': 'Cropping is one of the most basic and frequent edits in photography and design. Eliminating empty space at borders, centering the photo\'s subject, adjusting ratio to platform requirements or removing distracting background elements — all solved with a good crop.',
        'seo_p2': 'Professional cases: cropping a product photo for square framing (Instagram), cutting a portrait to document ratio, extracting a specific detail from a large image, or adjusting a photo to fit a specific area in a layout.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Profile photos',
        'use1_p': 'Crop portraits to exact profile photo ratios — square for Instagram, 4:5 for LinkedIn.',
        'use2_h': 'Product photos',
        'use2_p': 'Frame products with uniform space around them for visual consistency in catalogs and stores.',
        'use3_h': 'Documents and forms',
        'use3_p': 'Crop photos to the exact dimensions of form fields or official documents.',
        'use4_h': 'Detail extraction',
        'use4_p': 'Highlight a face, product or specific element from a panoramic or group photo.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Crop Image',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I use preset ratios?',
        'faq2_a': 'Yes. In addition to free crop, you can select ratios like 1:1, 4:3, 16:9, 3:4 for specific platform use.',
        'faq3_q': 'Is quality maintained in the cropped area?',
        'faq3_a': 'Yes. Cropping does not recompress the image — the selected area maintains the original resolution.',
        'faq4_q': 'Can I define crop coordinates manually?',
        'faq4_a': 'Yes. In addition to visual selection, you can enter exact coordinates (x, y, width, height) for precise cropping.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Resize Image',
        'rel2': 'Compress Image',
        'rel3': 'Rotate Image',
        'rel4': 'Remove Background',
        'rel5': 'Watermark',
        'rel6': 'Convert Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}


// ===== SEO ARTICLES — IMG TOOLS (batch 4) =====

function appendRemoveBgArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como remover fundo de imagem online e grátis — fundo transparente em segundos',
        'lead': 'Precisa de uma imagem sem fundo para usar em apresentação, site ou material gráfico? Esta ferramenta remove o fundo automaticamente usando IA — sem Photoshop, sem trabalho manual, em segundos.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a foto com o fundo que deseja remover',
        'step2_lbl': 'Processamento automático',
        'step2_sub': 'A IA identifica e remove o fundo automaticamente',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Imagem PNG com fundo transparente pronta',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Quando remover o fundo de uma imagem resolve seu problema',
        'seo_p1': 'Imagens sem fundo (com transparência) são essenciais em design: logos que funcionam em qualquer fundo, fotos de produtos em e-commerce, montagens para apresentações, stickers para redes sociais. Recortar manualmente no Photoshop leva minutos — a remoção automática por IA leva segundos.',
        'seo_p2': 'A tecnologia de remoção de fundo identifica automaticamente o sujeito principal da imagem e separa do fundo, produzindo um PNG com fundo transparente. Funciona bem com pessoas, produtos, animais e objetos com bordas definidas.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Fotos de produtos',
        'use1_p': 'Remova o fundo de fotos de produtos para usar em lojas online com fundo branco, colorido ou personalizado.',
        'use2_h': 'Retratos profissionais',
        'use2_p': 'Extraia a pessoa de uma foto para usar em apresentações, LinkedIn ou materiais de marketing.',
        'use3_h': 'Logos e ícones',
        'use3_p': 'Separe logos fotografados de fundos coloridos ou texturizados para uso em documentos e sites.',
        'use4_h': 'Montagens criativas',
        'use4_p': 'Combine sujeitos extraídos com novos fundos para criar composições, cartazes e conteúdo para redes sociais.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Remover Fundo',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A remoção funciona com qualquer tipo de imagem?',
        'faq2_a': 'Funciona melhor com sujeitos de bordas definidas (pessoas, produtos, animais). Imagens com fundo similar ao sujeito podem ter resultados menos precisos.',
        'faq3_q': 'O resultado é PNG com transparência?',
        'faq3_a': 'Sim. A imagem de saída é um PNG com canal alfa — fundo completamente transparente para uso em qualquer contexto.',
        'faq4_q': 'Posso refinar manualmente o recorte?',
        'faq4_a': 'Após o processamento automático, é possível ajustar as bordas manualmente para um resultado mais preciso.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Redimensionar',
        'rel3': 'Recortar',
        'rel4': 'Marca d\'água',
        'rel5': 'Converter Imagem',
        'rel6': 'Filtros',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to remove image background online for free — transparent background in seconds',
        'lead': 'Need an image without a background to use in a presentation, website or graphic material? This tool removes the background automatically using AI — no Photoshop, no manual work, in seconds.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the photo with the background you want to remove',
        'step2_lbl': 'Automatic processing',
        'step2_sub': 'AI identifies and removes the background automatically',
        'step3_lbl': 'Download the result',
        'step3_sub': 'PNG image with transparent background ready',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'When removing an image background solves your problem',
        'seo_p1': 'Images without backgrounds (with transparency) are essential in design: logos that work on any background, product photos in e-commerce, montages for presentations, stickers for social media. Manually cutting in Photoshop takes minutes — automatic AI removal takes seconds.',
        'seo_p2': 'Background removal technology automatically identifies the main subject of the image and separates it from the background, producing a PNG with a transparent background. Works well with people, products, animals and objects with defined edges.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Product photos',
        'use1_p': 'Remove backgrounds from product photos to use in online stores with white, colored or custom backgrounds.',
        'use2_h': 'Professional portraits',
        'use2_p': 'Extract a person from a photo to use in presentations, LinkedIn or marketing materials.',
        'use3_h': 'Logos and icons',
        'use3_p': 'Separate photographed logos from colored or textured backgrounds for use in documents and websites.',
        'use4_h': 'Creative montages',
        'use4_p': 'Combine extracted subjects with new backgrounds to create compositions, posters and social media content.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Remove Background',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Does removal work with any type of image?',
        'faq2_a': 'It works best with subjects with defined edges (people, products, animals). Images with backgrounds similar to the subject may have less precise results.',
        'faq3_q': 'Is the result a PNG with transparency?',
        'faq3_a': 'Yes. The output image is a PNG with an alpha channel — completely transparent background for use in any context.',
        'faq4_q': 'Can I manually refine the cutout?',
        'faq4_a': 'After automatic processing, it is possible to manually adjust edges for a more precise result.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Resize Image',
        'rel3': 'Crop Image',
        'rel4': 'Watermark',
        'rel5': 'Convert Image',
        'rel6': 'Filters',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgUpscaleArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como ampliar imagem com IA online e grátis — aumente resolução sem perder nitidez',
        'lead': 'Precisa aumentar o tamanho de uma imagem pequena sem que fique pixelada? Esta ferramenta usa inteligência artificial para ampliar fotos em 2x, 4x ou mais — mantendo nitidez e detalhes que métodos tradicionais perdem.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem de baixa resolução que deseja ampliar',
        'step2_lbl': 'Escolha o fator',
        'step2_sub': 'Selecione 2x, 4x ou outro fator de ampliação',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Imagem ampliada com alta nitidez pronta para download',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Por que ampliar imagem com IA é diferente do redimensionamento comum',
        'seo_p1': 'O redimensionamento tradicional simplesmente estica os pixels existentes, resultando em imagem borrada e pixelada. A ampliação por IA é diferente: algoritmos treinados em milhões de imagens aprendem a inferir detalhes e reconstituir bordas nítidas, produzindo um resultado visualmente superior ao método convencional.',
        'seo_p2': 'Casos de uso reais: restaurar fotos antigas digitalizadas em baixa resolução, ampliar logotipos para uso em impressão de grande formato, melhorar qualidade de imagens de produtos pequenas para uso em e-commerce, ou recuperar detalhes de capturas de tela comprimidas.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Fotos antigas',
        'use1_p': 'Restaure e amplie fotos digitalizadas ou tiradas com câmeras antigas de baixa resolução.',
        'use2_h': 'Impressão em grande formato',
        'use2_p': 'Amplie imagens para uso em banners, lonas e materiais impressos de grande escala.',
        'use3_h': 'Fotos de produtos',
        'use3_p': 'Melhore a qualidade de imagens de produtos pequenas para apresentar melhor em lojas online.',
        'use4_h': 'Capturas de tela e logos',
        'use4_p': 'Melhore a resolução de logos e screenshots para uso em apresentações e materiais profissionais.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Ampliar Imagem',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'A ampliação com IA é melhor que o redimensionamento comum?',
        'faq2_a': 'Sim. A IA reconstrói detalhes e bordas com nitidez, enquanto o redimensionamento comum apenas estica pixels, resultando em imagem borrada.',
        'faq3_q': 'Qual o fator máximo de ampliação?',
        'faq3_a': 'Você pode ampliar em 2x ou 4x. Fatores maiores funcionam melhor com imagens de qualidade mínima — imagens muito degradadas terão resultados limitados.',
        'faq4_q': 'Funciona com qualquer tipo de imagem?',
        'faq4_a': 'Funciona melhor com fotos e imagens naturais. Imagens muito degradadas, com artefatos de compressão graves, terão resultado inferior.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Comprimir Imagem',
        'rel2': 'Redimensionar',
        'rel3': 'Remover Fundo',
        'rel4': 'Filtros',
        'rel5': 'Recortar',
        'rel6': 'Converter Imagem',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to upscale images with AI online for free — increase resolution without losing sharpness',
        'lead': 'Need to increase the size of a small image without it becoming pixelated? This tool uses artificial intelligence to enlarge photos 2x, 4x or more — maintaining sharpness and details that traditional methods lose.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the low-resolution image you want to enlarge',
        'step2_lbl': 'Choose the factor',
        'step2_sub': 'Select 2x, 4x or another enlargement factor',
        'step3_lbl': 'Download the result',
        'step3_sub': 'Enlarged image with high sharpness ready to download',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Why AI image upscaling is different from regular resizing',
        'seo_p1': 'Traditional resizing simply stretches existing pixels, resulting in a blurry and pixelated image. AI upscaling is different: algorithms trained on millions of images learn to infer details and reconstruct sharp edges, producing a visually superior result compared to the conventional method.',
        'seo_p2': 'Real use cases: restoring old photos scanned at low resolution, enlarging logos for large format printing, improving the quality of small product images for e-commerce, or recovering details from compressed screenshots.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Old photos',
        'use1_p': 'Restore and enlarge scanned photos or those taken with old low-resolution cameras.',
        'use2_h': 'Large format printing',
        'use2_p': 'Enlarge images for use in banners, canvases and large-scale printed materials.',
        'use3_h': 'Product photos',
        'use3_p': 'Improve the quality of small product images to present better in online stores.',
        'use4_h': 'Screenshots and logos',
        'use4_p': 'Improve the resolution of logos and screenshots for use in presentations and professional materials.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about AI Upscale',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Is AI upscaling better than regular resizing?',
        'faq2_a': 'Yes. AI reconstructs details and edges with sharpness, while regular resizing just stretches pixels, resulting in a blurry image.',
        'faq3_q': 'What is the maximum upscaling factor?',
        'faq3_a': 'You can enlarge by 2x or 4x. Larger factors work best with images of minimum quality — very degraded images will have limited results.',
        'faq4_q': 'Does it work with any type of image?',
        'faq4_a': 'Works best with photos and natural images. Very degraded images with severe compression artifacts will have inferior results.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Compress Image',
        'rel2': 'Resize Image',
        'rel3': 'Remove Background',
        'rel4': 'Filters',
        'rel5': 'Crop Image',
        'rel6': 'Convert Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendMemeGenArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como criar meme online e grátis — adicione texto em imagens sem instalar nada',
        'lead': 'Quer criar um meme engraçado, adicionar legenda em foto ou criar conteúdo para redes sociais? Esta ferramenta adiciona texto em imagens com estilo de meme — fonte grande, contorno, posicionamento livre.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem base do meme',
        'step2_lbl': 'Adicione o texto',
        'step2_sub': 'Digite as legendas superior e inferior com a fonte e cor desejadas',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Criador de memes: para que serve além do humor',
        'seo_p1': 'O formato de meme — imagem com texto sobreposto — é uma das formas de comunicação mais eficazes nas redes sociais. Além do humor, ele é usado para ilustrar pontos em discussões, criar conteúdo educativo visual, produzir material de marketing informal e gerar engajamento em comunidades online.',
        'seo_p2': 'A ferramenta permite criar não só memes clássicos mas qualquer imagem com texto sobreposto: citações visuais, cartões motivacionais, thumbnails para YouTube, cards de depoimentos para Instagram, avisos e comunicados internos em formato visual.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Memes para redes sociais',
        'use1_p': 'Crie memes relevantes para sua comunidade ou nicho para aumentar engajamento e compartilhamentos.',
        'use2_h': 'Conteúdo educativo',
        'use2_p': 'Ilustre conceitos com humor ou impacto visual para tornar conteúdo técnico mais acessível.',
        'use3_h': 'Marketing informal',
        'use3_p': 'Crie conteúdo de identificação com a audiência usando formatos populares de meme.',
        'use4_h': 'Comunicação interna',
        'use4_p': 'Avisos e comunicados internos em formato visual têm mais impacto e taxa de leitura do que texto puro.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Criar Meme',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso usar minhas próprias imagens?',
        'faq2_a': 'Sim. Faça upload de qualquer JPG ou PNG. Use apenas imagens que você tem direito de usar ou que são de domínio público.',
        'faq3_q': 'Posso personalizar a fonte e cor do texto?',
        'faq3_a': 'Sim. Escolha tamanho, cor e estilo da fonte, além de adicionar contorno para melhor legibilidade sobre qualquer tipo de imagem.',
        'faq4_q': 'O meme criado tem marca d\'água do FileBito?',
        'faq4_a': 'Não. A imagem gerada é totalmente limpa para uso sem identificação da ferramenta.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Marca d\'água',
        'rel2': 'Carimbo',
        'rel3': 'Comprimir Imagem',
        'rel4': 'Redimensionar',
        'rel5': 'Filtros',
        'rel6': 'Recortar',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to create a meme online for free — add text to images without installing anything',
        'lead': 'Want to create a funny meme, add a caption to a photo or create social media content? This tool adds text to images in meme style — large font, outline, free positioning.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the meme base image',
        'step2_lbl': 'Add text',
        'step2_sub': 'Type the top and bottom captions with the desired font and color',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Meme creator: what it is used for beyond humor',
        'seo_p1': 'The meme format — image with overlaid text — is one of the most effective forms of communication on social media. Beyond humor, it is used to illustrate points in discussions, create visual educational content, produce informal marketing material and generate engagement in online communities.',
        'seo_p2': 'The tool lets you create not just classic memes but any image with overlaid text: visual quotes, motivational cards, YouTube thumbnails, Instagram testimonial cards, internal notices and communications in visual format.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Social media memes',
        'use1_p': 'Create relevant memes for your community or niche to increase engagement and shares.',
        'use2_h': 'Educational content',
        'use2_p': 'Illustrate concepts with humor or visual impact to make technical content more accessible.',
        'use3_h': 'Informal marketing',
        'use3_p': 'Create relatable content for your audience using popular meme formats.',
        'use4_h': 'Internal communication',
        'use4_p': 'Internal notices in visual format have more impact and higher read rates than plain text.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Meme Generator',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I use my own images?',
        'faq2_a': 'Yes. Upload any JPG or PNG. Use only images you have the right to use or that are in the public domain.',
        'faq3_q': 'Can I customize the font and text color?',
        'faq3_a': 'Yes. Choose font size, color and style, plus add an outline for better readability over any type of image.',
        'faq4_q': 'Does the created meme have a FileBito watermark?',
        'faq4_a': 'No. The generated image is completely clean for use without tool identification.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Watermark',
        'rel2': 'Stamp',
        'rel3': 'Compress Image',
        'rel4': 'Resize Image',
        'rel5': 'Filters',
        'rel6': 'Crop Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgStampArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como adicionar carimbo em imagem online e grátis',
        'lead': 'Precisa adicionar um carimbo de texto ou imagem em fotos? Esta ferramenta coloca carimbos estilizados — "APROVADO", "PAGO", "CONFIDENCIAL" ou customizados — em qualquer imagem, diretamente no navegador.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem que receberá o carimbo',
        'step2_lbl': 'Crie o carimbo',
        'step2_sub': 'Digite o texto ou faça upload do carimbo em PNG, ajuste posição e estilo',
        'step3_lbl': 'Baixe o resultado',
        'step3_sub': 'Arquivo pronto para usar imediatamente',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Carimbo digital em imagens: usos e vantagens',
        'seo_p1': 'O carimbo digital substitui o carimbo físico de borracha em contextos onde a documentação é digital. Marcar uma foto de produto como "VENDIDO", uma proposta como "APROVADO" pelo gerente, ou uma amostra como "PROVA — NÃO PUBLICAR" são casos comuns onde o carimbo visual agrega informação de status ao documento.',
        'seo_p2': 'Diferente da marca d\'água (discreta e diagonal), o carimbo é um elemento de status claro e proeminente, geralmente posicionado em canto ou centro com alta opacidade. Pode ser texto estilizado ou uma imagem de carimbo existente em PNG.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentação de status',
        'use1_p': 'Marque imagens de documentos com status visual claro: APROVADO, REJEITADO, EM ANÁLISE.',
        'use2_h': 'Controle de amostras',
        'use2_p': 'Adicione carimbo "AMOSTRA" ou "PROVA" em imagens enviadas para aprovação de clientes.',
        'use3_h': 'Imóveis e produtos',
        'use3_p': 'Marque fotos de imóveis ou produtos com "VENDIDO", "RESERVADO" ou "OFERTA" visualmente.',
        'use4_h': 'Identificação de versão',
        'use4_p': 'Adicione "VERSÃO RASCUNHO" ou número de versão em documentos visuais para controle de revisões.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Carimbo',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Posso criar carimbos com texto personalizado?',
        'faq2_a': 'Sim. Digite qualquer texto e personalize a fonte, tamanho, cor e borda do carimbo.',
        'faq3_q': 'Posso usar um carimbo existente em PNG?',
        'faq3_a': 'Sim. Faça upload de uma imagem PNG (idealmente com fundo transparente) para aplicar como carimbo.',
        'faq4_q': 'O carimbo pode ser rotacionado?',
        'faq4_a': 'Sim. Você pode ajustar o ângulo do carimbo para o estilo inclinado clássico de carimbos físicos.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'Marca d\'água',
        'rel2': 'Criar Meme',
        'rel3': 'Comprimir Imagem',
        'rel4': 'Redimensionar',
        'rel5': 'Marca d\'água PDF',
        'rel6': 'Recortar',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to add a stamp to images online for free',
        'lead': 'Need to add a text or image stamp to photos? This tool places stylized stamps — "APPROVED", "PAID", "CONFIDENTIAL" or custom ones — on any image, directly in the browser.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image that will receive the stamp',
        'step2_lbl': 'Create the stamp',
        'step2_sub': 'Type text or upload a PNG stamp, adjust position and style',
        'step3_lbl': 'Download the result',
        'step3_sub': 'File ready to use immediately',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Digital stamps on images: uses and advantages',
        'seo_p1': 'The digital stamp replaces the physical rubber stamp in contexts where documentation is digital. Marking a product photo as "SOLD", a proposal as "APPROVED" by the manager, or a sample as "PROOF — DO NOT PUBLISH" are common cases where a visual stamp adds status information to the document.',
        'seo_p2': 'Unlike a watermark (discreet and diagonal), the stamp is a clear and prominent status element, usually positioned in a corner or center with high opacity. It can be stylized text or an existing PNG stamp image.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Status documentation',
        'use1_p': 'Mark document images with clear visual status: APPROVED, REJECTED, UNDER REVIEW.',
        'use2_h': 'Sample control',
        'use2_p': 'Add "SAMPLE" or "PROOF" stamp to images sent for client approval.',
        'use3_h': 'Real estate and products',
        'use3_p': 'Mark property or product photos with "SOLD", "RESERVED" or "OFFER" visually.',
        'use4_h': 'Version identification',
        'use4_p': 'Add "DRAFT VERSION" or version number to visual documents for revision control.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Stamp',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Can I create stamps with custom text?',
        'faq2_a': 'Yes. Type any text and customize the font, size, color and border of the stamp.',
        'faq3_q': 'Can I use an existing PNG stamp?',
        'faq3_a': 'Yes. Upload a PNG image (ideally with transparent background) to apply as a stamp.',
        'faq4_q': 'Can the stamp be rotated?',
        'faq4_a': 'Yes. You can adjust the stamp angle for the classic tilted style of physical stamps.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'Watermark',
        'rel2': 'Meme Generator',
        'rel3': 'Compress Image',
        'rel4': 'Resize Image',
        'rel5': 'PDF Watermark',
        'rel6': 'Crop Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendBarcodeGenArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como gerar código de barras online e grátis — EAN, Code128 e mais',
        'lead': 'Precisa criar um código de barras para produto, documento ou identificação? Esta ferramenta gera códigos de barras nos formatos mais comuns — EAN-13, Code 128, Code 39, UPC — pronto para imprimir ou usar digitalmente.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Digite ou cole o conteúdo',
        'step1_sub': 'Insira o texto ou dados na área de entrada',
        'step2_lbl': 'Escolha o formato',
        'step2_sub': 'Selecione o tipo de código de barras (EAN-13, Code 128, etc.)',
        'step3_lbl': 'Copie ou baixe',
        'step3_sub': 'Baixe como PNG ou SVG pronto para imprimir',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'Tipos de código de barras e quando usar cada um',
        'seo_p1': 'Existem diferentes tipos de código de barras para diferentes finalidades. EAN-13 é o padrão para produtos comercializados no varejo. Code 128 é versátil e suporta letras e números, ideal para logística e documentos. Code 39 é mais antigo mas amplamente compatível. QR Code é técnicamente um código 2D, mas aceito como evolução dos códigos de barras tradicionais.',
        'seo_p2': 'Uso prático: identificação de produtos em estoque, etiquetas para correspondências, controle de patrimônio, identificação de documentos em sistemas de arquivo, rastreamento de entregas em pequenas operações logísticas.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Produtos e varejo',
        'use1_p': 'Gere EAN-13 para produtos vendidos em lojas físicas compatíveis com leitoras de caixa.',
        'use2_h': 'Controle de estoque',
        'use2_p': 'Crie etiquetas com Code 128 para identificação de itens em armazéns e depósitos.',
        'use3_h': 'Documentação',
        'use3_p': 'Adicione código de barras em documentos para identificação rápida em sistemas de arquivo físico.',
        'use4_h': 'Logística e rastreamento',
        'use4_p': 'Gere códigos para etiquetas de envio e controle de entregas em operações próprias.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre Código de Barras',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'Qual formato de código de barras devo usar?',
        'faq2_a': 'EAN-13 para produtos de varejo, Code 128 para logística e documentos, Code 39 para sistemas legados. Para dados complexos ou URLs, use QR Code.',
        'faq3_q': 'Posso baixar o código de barras em alta resolução?',
        'faq3_a': 'Sim. Você pode baixar como SVG (vetorial, infinitamente escalável) ou PNG em alta resolução para impressão.',
        'faq4_q': 'O código de barras gerado pode ser lido por qualquer scanner?',
        'faq4_a': 'Sim. Os códigos gerados seguem os padrões internacionais e funcionam com qualquer leitor de código de barras compatível com o formato escolhido.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'QR Code',
        'rel2': 'QR PIX',
        'rel3': 'Imagem para PDF',
        'rel4': 'Favicon',
        'rel5': 'Marca d\'água',
        'rel6': 'Comprimir Imagem',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to generate barcodes online for free — EAN, Code128 and more',
        'lead': 'Need to create a barcode for a product, document or identification? This tool generates barcodes in the most common formats — EAN-13, Code 128, Code 39, UPC — ready to print or use digitally.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Type or paste content',
        'step1_sub': 'Insert text or data in the input area',
        'step2_lbl': 'Choose the format',
        'step2_sub': 'Select the barcode type (EAN-13, Code 128, etc.)',
        'step3_lbl': 'Copy or download',
        'step3_sub': 'Download as PNG or SVG ready to print',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'Types of barcodes and when to use each one',
        'seo_p1': 'There are different types of barcodes for different purposes. EAN-13 is the standard for products sold in retail. Code 128 is versatile and supports letters and numbers, ideal for logistics and documents. Code 39 is older but widely compatible. QR Code is technically a 2D code, but accepted as an evolution of traditional barcodes.',
        'seo_p2': 'Practical use: product identification in inventory, labels for correspondence, asset control, document identification in filing systems, delivery tracking in small logistics operations.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Products and retail',
        'use1_p': 'Generate EAN-13 for products sold in physical stores compatible with checkout scanners.',
        'use2_h': 'Inventory control',
        'use2_p': 'Create labels with Code 128 for item identification in warehouses and depots.',
        'use3_h': 'Documentation',
        'use3_p': 'Add barcodes to documents for quick identification in physical filing systems.',
        'use4_h': 'Logistics and tracking',
        'use4_p': 'Generate codes for shipping labels and delivery control in own operations.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about Barcode',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Which barcode format should I use?',
        'faq2_a': 'EAN-13 for retail products, Code 128 for logistics and documents, Code 39 for legacy systems. For complex data or URLs, use QR Code.',
        'faq3_q': 'Can I download the barcode in high resolution?',
        'faq3_a': 'Yes. You can download as SVG (vector, infinitely scalable) or high-resolution PNG for printing.',
        'faq4_q': 'Can the generated barcode be read by any scanner?',
        'faq4_a': 'Yes. The generated codes follow international standards and work with any barcode reader compatible with the chosen format.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'QR Code',
        'rel2': 'PIX QR',
        'rel3': 'Image to PDF',
        'rel4': 'Favicon',
        'rel5': 'Watermark',
        'rel6': 'Compress Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

function appendImgOcrArticle(container) {
  var ART_I18N = {
    'pt': {
        'badge_free': '100% grátis',
        'badge_noreg': 'Sem cadastro',
        'badge_local': 'Processado no navegador',
        'badge_priv': 'Arquivos nunca saem do dispositivo',
        'h1': 'Como extrair texto de imagem (OCR) online e grátis — digitalize documentos',
        'lead': 'Precisa extrair texto de uma foto, print ou documento escaneado? Esta ferramenta usa OCR (reconhecimento óptico de caracteres) para converter imagens em texto editável — sem digitar nada manualmente.',
        'how_label': 'Como funciona — 3 passos simples',
        'step1_lbl': 'Carregue o arquivo',
        'step1_sub': 'Selecione a imagem ou PDF com o texto que deseja extrair',
        'step2_lbl': 'Processamento OCR',
        'step2_sub': 'O sistema reconhece e extrai o texto automaticamente',
        'step3_lbl': 'Copie ou baixe',
        'step3_sub': 'Copie o texto extraído ou baixe como arquivo TXT',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'usos por dia',
        'stat2_v': '< 3s',
        'stat2_l': 'tempo médio',
        'stat3_v': '0 KB',
        'stat3_l': 'enviados para servidores',
        'stat4_v': '100%',
        'stat4_l': 'no seu navegador',
        'seo_h2': 'O que é OCR e quando você precisa',
        'seo_p1': 'OCR (Optical Character Recognition) é a tecnologia que lê texto impresso ou manuscrito em imagens e o converte em texto digital editável. A necessidade surge quando você tem uma foto de um contrato, um print de e-mail importante, uma nota fiscal escaneada ou qualquer documento em imagem que precisa virar texto para editar, pesquisar ou copiar.',
        'seo_p2': 'Antes do OCR, você precisava redigitar o conteúdo manualmente — um processo lento e sujeito a erros. Com OCR, um documento de 10 páginas é transcrito em segundos com alta precisão, especialmente para textos impressos em fontes padrão.',
        'use_h2': 'Quando usar — os 4 casos mais comuns',
        'use1_h': 'Documentos escaneados',
        'use1_p': 'Converta notas fiscais, contratos e formulários escaneados em texto editável.',
        'use2_h': 'Fotos de textos',
        'use2_p': 'Extraia texto de fotos de placas, cardápios, livros físicos ou qualquer superfície com texto impresso.',
        'use3_h': 'Prints e capturas',
        'use3_p': 'Converta prints de e-mails, chats ou sistemas em texto para copiar, editar ou arquivar.',
        'use4_h': 'Digitalização de arquivos físicos',
        'use4_p': 'Acelere a digitalização de documentos históricos e arquivos físicos convertendo para texto pesquisável.',
        'cmp_h2': 'FileBito vs. outras ferramentas',
        'cmp_c1': 'Recurso',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Alternativas pagas',
        'cmp_c4': 'Outros online',
        'cmp_r1': 'Grátis sem limite',
        'cmp_r2': 'Sem upload para servidor',
        'cmp_r3': 'Sem cadastro',
        'cmp_r4': 'Funciona offline',
        'cmp_y': '✓ Sim',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ Após carregar',
        'cmp_yn': '✓ Não tem',
        'cmp_np': '✗ Pago',
        'cmp_nn': '✗ Nuvem',
        'cmp_no': '✗ Obrigatório',
        'cmp_nd': '✗ Limite diário',
        'cmp_ns': '✗ Para salvar',
        'cmp_ni': '✗ Precisa internet',
        'faq_h2': 'Perguntas frequentes sobre OCR',
        'faq1_q': 'Meus arquivos ficam armazenados em algum servidor?',
        'faq1_a': 'Não. Todo o processamento acontece no seu navegador — nenhum byte dos seus arquivos trafega pela internet. Você pode verificar isso ativando o modo avião após a página carregar.',
        'faq2_q': 'O OCR funciona com qualquer idioma?',
        'faq2_a': 'O sistema suporta os principais idiomas, incluindo português, inglês, espanhol, francês e alemão. A precisão é melhor para textos impressos em fontes padrão.',
        'faq3_q': 'Funciona com texto manuscrito?',
        'faq3_a': 'O OCR tem precisão menor para texto manuscrito. Funciona melhor com texto impresso ou datilografado.',
        'faq4_q': 'A precisão é de 100%?',
        'faq4_a': 'Para textos impressos em boa resolução, a precisão é muito alta. Revise sempre o resultado, especialmente em documentos com fontes incomuns ou baixa qualidade de imagem.',
        'faq5_q': 'Funciona bem no celular e tablet?',
        'faq5_a': 'Sim. O FileBito é responsivo e funciona em qualquer navegador moderno — Chrome, Safari e Firefox no Android e iOS.',
        'rel_h2': 'Ferramentas relacionadas',
        'rel1': 'PDF para JPG',
        'rel2': 'Imagem para PDF',
        'rel3': 'Localizar e Substituir',
        'rel4': 'Maiúsculas',
        'rel5': 'Comprimir Imagem',
        'rel6': 'Converter Imagem',
        'cta_p': 'Pronto para usar?',
        'cta_s': 'Role para o topo e comece agora — é gratuito'
  },
    'en': {
        'badge_free': '100% free',
        'badge_noreg': 'No sign-up',
        'badge_local': 'Processed in browser',
        'badge_priv': 'Files never leave your device',
        'h1': 'How to extract text from images (OCR) online for free — digitize documents',
        'lead': 'Need to extract text from a photo, screenshot or scanned document? This tool uses OCR (optical character recognition) to convert images into editable text — without typing anything manually.',
        'how_label': 'How it works — 3 simple steps',
        'step1_lbl': 'Upload the file',
        'step1_sub': 'Select the image or PDF with the text you want to extract',
        'step2_lbl': 'OCR processing',
        'step2_sub': 'The system recognizes and extracts text automatically',
        'step3_lbl': 'Copy or download',
        'step3_sub': 'Copy the extracted text or download as TXT file',
        'stat1_v': 'Ilimitado',
        'stat1_l': 'uses per day',
        'stat2_v': '< 3s',
        'stat2_l': 'average time',
        'stat3_v': '0 KB',
        'stat3_l': 'sent to servers',
        'stat4_v': '100%',
        'stat4_l': 'in your browser',
        'seo_h2': 'What OCR is and when you need it',
        'seo_p1': 'OCR (Optical Character Recognition) is the technology that reads printed or handwritten text in images and converts it into editable digital text. The need arises when you have a photo of a contract, a screenshot of an important email, a scanned invoice or any image document that needs to become text for editing, searching or copying.',
        'seo_p2': 'Before OCR, you had to retype the content manually — a slow and error-prone process. With OCR, a 10-page document is transcribed in seconds with high accuracy, especially for text printed in standard fonts.',
        'use_h2': 'When to use it — the 4 most common cases',
        'use1_h': 'Scanned documents',
        'use1_p': 'Convert scanned invoices, contracts and forms into editable text.',
        'use2_h': 'Text photos',
        'use2_p': 'Extract text from photos of signs, menus, physical books or any surface with printed text.',
        'use3_h': 'Screenshots',
        'use3_p': 'Convert email, chat or system screenshots into text to copy, edit or archive.',
        'use4_h': 'Physical archive digitization',
        'use4_p': 'Accelerate the digitization of historical documents and physical archives by converting to searchable text.',
        'cmp_h2': 'FileBito vs. other tools',
        'cmp_c1': 'Feature',
        'cmp_c2': 'FileBito',
        'cmp_c3': 'Paid alternatives',
        'cmp_c4': 'Other online',
        'cmp_r1': 'Free with no limit',
        'cmp_r2': 'No server upload',
        'cmp_r3': 'No sign-up',
        'cmp_r4': 'Works offline',
        'cmp_y': '✓ Yes',
        'cmp_yl': '✓ Local',
        'cmp_ya': '✓ After loading',
        'cmp_yn': '✓ None',
        'cmp_np': '✗ Paid',
        'cmp_nn': '✗ Cloud',
        'cmp_no': '✗ Required',
        'cmp_nd': '✗ Daily limit',
        'cmp_ns': '✗ To save',
        'cmp_ni': '✗ Needs internet',
        'faq_h2': 'FAQ about OCR',
        'faq1_q': 'Are my files stored on any server?',
        'faq1_a': 'No. All processing happens in your browser — not a single byte of your files travels over the internet. You can verify this by switching to airplane mode after the page loads.',
        'faq2_q': 'Does OCR work with any language?',
        'faq2_a': 'The system supports the main languages, including English, Portuguese, Spanish, French and German. Accuracy is best for printed text in standard fonts.',
        'faq3_q': 'Does it work with handwritten text?',
        'faq3_a': 'OCR has lower accuracy for handwritten text. It works best with printed or typed text.',
        'faq4_q': 'Is accuracy 100%?',
        'faq4_a': 'For printed text in good resolution, accuracy is very high. Always review the result, especially in documents with unusual fonts or low image quality.',
        'faq5_q': 'Does it work well on mobile and tablet?',
        'faq5_a': 'Yes. FileBito is responsive and works in any modern browser — Chrome, Safari and Firefox on Android and iOS.',
        'rel_h2': 'Related tools',
        'rel1': 'PDF to JPG',
        'rel2': 'Image to PDF',
        'rel3': 'Find & Replace',
        'rel4': 'Text Case',
        'rel5': 'Compress Image',
        'rel6': 'Convert Image',
        'cta_p': 'Ready to get started?',
        'cta_s': 'Scroll up and start now — it\'s free'
  },
};
  var lang = (typeof getCurrentLang==='function')?getCurrentLang():'pt';
  var tx = ART_I18N[lang]||ART_I18N['pt'];
  function s(k){return tx[k]||ART_I18N['pt'][k]||k;}
  var art = document.createElement("article");
  art.className = "tool-seo-article";
  art.innerHTML = `
<hr class="art-sep">
<div class="art-trust">
  <span class="art-badge">${s('badge_free')}</span>
  <span class="art-badge">${s('badge_noreg')}</span>
  <span class="art-badge">${s('badge_local')}</span>
  <span class="art-badge">${s('badge_priv')}</span>
</div>
<h1 class="art-h1">${s('h1')}</h1>
<p class="art-lead">${s('lead')}</p>
<div class="art-how">
  <p class="art-how-label">${s('how_label')}</p>
  <div class="art-steps">
    <div class="art-step"><div class="art-step-n">1</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#ff6b35" stroke-width="1.5" fill="none"/><path d="M9 14h10M14 9v10" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step1_lbl')}</p><p class="art-step-sub">${s('step1_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">2</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" stroke="#378ADD" stroke-width="1.5" fill="none"/><path d="M9 10h10M9 14h7M9 18h5" stroke="#378ADD" stroke-width="1.5" stroke-linecap="round"/></svg></div><p class="art-step-lbl">${s('step2_lbl')}</p><p class="art-step-sub">${s('step2_sub')}</p></div>
    <div class="art-arrow">›</div>
    <div class="art-step"><div class="art-step-n">3</div><div class="art-step-icon"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="3" fill="#EAF3DE" stroke="#639922" stroke-width="1.5"/><path d="M10 14l3 3 5-5" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="art-step-lbl">${s('step3_lbl')}</p><p class="art-step-sub">${s('step3_sub')}</p></div>
  </div>
</div>
<div class="art-stats">
  <div class="art-stat"><p class="art-stat-v">${s('stat1_v')}</p><p class="art-stat-l">${s('stat1_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat2_v')}</p><p class="art-stat-l">${s('stat2_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat3_v')}</p><p class="art-stat-l">${s('stat3_l')}</p></div>
  <div class="art-stat"><p class="art-stat-v">${s('stat4_v')}</p><p class="art-stat-l">${s('stat4_l')}</p></div>
</div>
<div class="art-block">
  <h2 class="art-h2">${s('seo_h2')}</h2>
  <p class="art-p">${s('seo_p1')}</p>
  <p class="art-p">${s('seo_p2')}</p>
</div>
<h2 class="art-h2">${s('use_h2')}</h2>
<div class="art-use-grid">
  <div class="art-use-card"><div class="art-use-icon" style="background:#E6F1FB"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#185FA5" stroke-width="1.1" fill="none"/><path d="M5 6h8M5 9h6M5 12h4" stroke="#185FA5" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use1_h')}</h3><p class="art-p">${s('use1_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EAF3DE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 4h12M3 8h8M3 12h10" stroke="#3B6D11" stroke-width="1.1" stroke-linecap="round"/><circle cx="14" cy="12" r="3.5" fill="none" stroke="#3B6D11" stroke-width="1.1"/><path d="M12.5 12h3M14 10.5v3" stroke="#3B6D11" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use2_h')}</h3><p class="art-p">${s('use2_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#EEEDFE"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><rect x="8" y="5" width="8" height="11" rx="1.5" stroke="#534AB7" stroke-width="1.1" fill="none"/><path d="M5 7h3M5 10h3" stroke="#534AB7" stroke-width="1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use3_h')}</h3><p class="art-p">${s('use3_p')}</p></div>
  <div class="art-use-card"><div class="art-use-icon" style="background:#FAEEDA"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="#BA7517" stroke-width="1.1" fill="none"/><path d="M5 8h8M5 11h5" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/><path d="M13 2v2M5 2v2" stroke="#BA7517" stroke-width="1.1" stroke-linecap="round"/></svg></div><h3 class="art-h3">${s('use4_h')}</h3><p class="art-p">${s('use4_p')}</p></div>
</div>
<h2 class="art-h2">${s('cmp_h2')}</h2>
<table class="art-cmp">
  <thead><tr><th>${s('cmp_c1')}</th><th>${s('cmp_c2')}</th><th>${s('cmp_c3')}</th><th>${s('cmp_c4')}</th></tr></thead>
  <tbody>
    <tr><td>${s('cmp_r1')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_np')}</span></td><td><span class="pill-n">${s('cmp_nd')}</span></td></tr>
    <tr><td>${s('cmp_r2')}</td><td><span class="pill-y">${s('cmp_yl')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td><td><span class="pill-n">${s('cmp_nn')}</span></td></tr>
    <tr><td>${s('cmp_r3')}</td><td><span class="pill-y">${s('cmp_y')}</span></td><td><span class="pill-n">${s('cmp_no')}</span></td><td><span class="pill-n">${s('cmp_ns')}</span></td></tr>
    <tr><td>${s('cmp_r4')}</td><td><span class="pill-y">${s('cmp_ya')}</span></td><td><span class="pill-y">${s('cmp_yn')}</span></td><td><span class="pill-n">${s('cmp_ni')}</span></td></tr>
  </tbody>
</table>
<h2 class="art-h2">${s('faq_h2')}</h2>
<div class="art-faq">
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq1_q')}</p><p class="art-faq-a">${s('faq1_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq2_q')}</p><p class="art-faq-a">${s('faq2_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq3_q')}</p><p class="art-faq-a">${s('faq3_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq4_q')}</p><p class="art-faq-a">${s('faq4_a')}</p></div>
  <div class="art-faq-item"><p class="art-faq-q"><span class="art-faq-dot"><svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2L6.5 2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${s('faq5_q')}</p><p class="art-faq-a">${s('faq5_a')}</p></div>
</div>
<h2 class="art-h2" style="margin-bottom:.85rem">${s('rel_h2')}</h2>
<div class="art-rel">
  <span class="art-rel-a" onclick="openTool('split-pdf')">${s('rel1')}</span>
  <span class="art-rel-a" onclick="openTool('compress-pdf')">${s('rel2')}</span>
  <span class="art-rel-a" onclick="openTool('rearrange-pdf')">${s('rel3')}</span>
  <span class="art-rel-a" onclick="openTool('extract-pages')">${s('rel4')}</span>
  <span class="art-rel-a" onclick="openTool('protect-pdf')">${s('rel5')}</span>
  <span class="art-rel-a" onclick="openTool('unlock-pdf')">${s('rel6')}</span>
</div>
<div class="art-cta"><p>${s('cta_p')}</p><span>${s('cta_s')}</span></div>
`;
  container.appendChild(art);
}

// Signal that articles are ready
if (typeof window._onArticlesLoaded === 'function') { window._onArticlesLoaded(); }
