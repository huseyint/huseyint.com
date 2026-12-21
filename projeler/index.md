---
title: Projects
description: Developer tools, desktop apps, and web development guides by Hüseyin Tüfekçilerli.
author: Hüseyin Tüfekçilerli
layout: default
lang: en
projects:
  - name: AI Coding Usage
    url: /agent-usage/
    summary: A desktop app that tracks Claude Code and Codex sessions, token usage, and estimated costs.
  - name: Installing Apache, PHP, and MySQL
    url: /projeler/apache-php-mysql/
    summary: A step-by-step guide in Turkish to setting up a web server on Windows XP.
  - name: Why Tables for Layout Are Stupid
    url: /projeler/aptal-tablolar/
    summary: A presentation in Turkish on moving from table-based layouts to CSS.
  - name: Ext JS Cheat Sheet
    url: /projeler/extjs-cheat-sheets/
    summary: A printable diagram of the Ext JS class hierarchy.
  - name: FxLibrarian
    url: /FxLibrarian/
    summary: A desktop viewer for the .NET Framework class library documentation.
  - name: PHP PageRank Script
    url: /projeler/php-pagerank/
    summary: A PHP script for checking a page’s Google PageRank, with instructions in Turkish.
  - name: RapidCheck
    url: /projeler/RapidCheck/
    summary: A Windows utility that checked for free RapidShare accounts.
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
