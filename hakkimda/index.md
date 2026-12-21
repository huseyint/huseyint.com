---
title: About
description: How I got started with programming and went from .NET development at Netsparker to product management and software architecture at Invicti Security.
author: Hüseyin Tüfekçilerli
layout: page
lang: en
portrait: /img/portrait.jpg
---
I’m Hüseyin Tüfekçilerli, a Principal Software Architect at [Invicti Security](https://www.invicti.com/). I live in the Austin area and build tools that help developers find security flaws in web applications.

## Getting started

I was born in Gönen, Türkiye, on October 12, 1985. I went to Ömer Seyfettin Primary School and spent four years at Gönen (İdris Tabak) Anatolian High School. I was way down the waiting list for T.C. Ziraat Bankası Balıkesir Science High School, but I made it in and graduated in 2003.

The first computer I used was an IBM Aptiva 486 DX2 back in 1998. I couldn’t get Windows to run, so I started with DOS and QuickBASIC. Then I found a book on Visual Basic 4.0. By the time I got to university, I’d spent years building things for fun.

I studied computer engineering at Marmara University from 2003 to 2007. A summer internship in 2005 led to my first job at Mind2Biz Informatics, a technology consulting firm. I stayed on as a Technical Development Specialist and later became a software development team lead.

## From Netsparker to Invicti

I joined Netsparker in 2011 as a .NET developer. There were only five or six of us then. I worked on our web application security scanner. One of the [changes I wrote about in 2013](https://www.invicti.com/blog/docs-and-faqs/netsparker-3-1-4-released-download) let people edit a scan policy right where they selected it, saving them a trip to a separate settings window.

As the company grew, I moved into product management. At Invicti, I served as [Director of Product Management](https://www.builtinaustin.com/articles/were-just-getting-started), working with customers and engineers to decide what to build next. Today, as Principal Software Architect, I focus on how we build those tools.

I’ve worked from home since my first day at Netsparker. After 14 years, I lifted my desk mat and found [a dent where I’d been resting my elbow](https://www.linkedin.com/posts/huseyint_14-y%C4%B1l-bu-foto%C4%9Fraf-evden-%C3%A7al%C4%B1%C5%9Fma-masam%C4%B1n-activity-7370889122086813696-nuq6). By then, the team had grown to more than 300 people.

{% assign downloads = site.static_files | map: "path" %}
{% if downloads contains '/cv.pdf' or downloads contains '/cv.docx' %}
Download my résumé
{% if downloads contains '/cv.pdf' %}[PDF](/cv.pdf){% endif %}
{% if downloads contains '/cv.docx' %}[DOCX](/cv.docx){% endif %}
{% endif %}
