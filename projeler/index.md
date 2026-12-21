---
title: Projeler
author: Hüseyin Tüfekçilerli
layout: default
lang: tr
projects:
  - name: AI Coding Usage
    url: /agent-usage/
    summary: Claude Code ve Codex oturumları, token kullanımı ve tahmini maliyetler için masaüstü uygulaması.
  - name: Apache, PHP ve MySQL Kurulumu
    url: /projeler/apache-php-mysql/
    summary: Windows üzerinde adım adım web sunucusu kurulumu.
  - name: Aptal Tablolar
    url: /projeler/aptal-tablolar/
    summary: Tablo tabanlı sayfa düzeninden CSS’e geçiş üzerine bir sunum.
  - name: ExtJS Cheat Sheet
    url: /projeler/extjs-cheat-sheets/
    summary: ExtJS geliştiricileri için hızlı başvuru kartları.
  - name: FxLibrarian
    url: /FxLibrarian/
    summary: .NET Framework sınıf kitaplığı belgeleri için masaüstü görüntüleyici.
  - name: PHP PageRank Script
    url: /projeler/php-pagerank/
    summary: Google PageRank değerini sorgulayan PHP betiği.
  - name: RapidCheck
    url: /projeler/RapidCheck/
    summary: RapidShare’de ücretsiz hesap olup olmadığını kontrol eden araç.
---
<h1 class="page-title">{{ page.title }}<span>.</span></h1>
<ul class="projects">
{% for project in page.projects %}
  <li>
    <a href="{{ project.url }}">
      <div>
        <h2>{{ project.name }}</h2>
        <p>{{ project.summary }}</p>
      </div>
      {% include arrow.html %}
    </a>
  </li>
{% endfor %}
</ul>
