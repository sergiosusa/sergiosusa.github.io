---
title: How to Make a Userscript
date: 2019-03-30 12:00:00 +0300
description: By the end of this, we'll all be making scripts.
img: como-se-hace-un-userscript.webp
img-cover: como-se-hace-un-userscript-cover.webp
tags: [ programming, userscript, javascript ]
category: desarrollo-de-software
ref: how-to-make-a-userscript
---

As I mentioned in episode #1 of my podcast (*¿Qué me estás container?*), I recorded a video explaining how a userscript
is structured, how to install it in Chrome and other browsers, and how useful this tool can be in everyday life.

<div class="center-text video-responsive">
<iframe width="100%" height="315" src="https://www.youtube.com/embed/3O6-bAJeRv0" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Don't forget to subscribe to the channel.

If you'd rather read, here's a short summary:

The first step is to install a browser extension that lets us add and run these kinds of scripts. You can find them at
the following links:

- <a href="https://tampermonkey.net" target="_blank">Tampermonkey (Chrome)</a>
- <a href="https://www.greasespot.net" target="_blank">Greasemonkey (Firefox)</a>
- <a href="https://addons.opera.com/sk/extensions/details/violent-monkey/" target="_blank">Violent Monkey (Opera)</a>

The second step is to learn the parts of a userscript. To do that, we'll first look at an empty one, and then I'll show
a real example.

``` javascript
// ==UserScript==
// @name         New Userscript
// @namespace    https://sergiosusa.com
// @version      0.1
// @description  try to take over the world!
// @author       You
// @match        https://github.com/sergiosusa/my-user-scripts/edit/master/README.md
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    // Your code here...
})();
```

The example above is divided into two parts: the “header,” or Metadata Block (delimited by the tags
``// ==UserScript==`` and ``// ==/UserScript==``), and the rest, which is the content.

The **Metadata Block** contains a set of options. In this example, they are the minimum required ones. Let's take a look
at what each one does:

**@name**: The name of the script.  
**@namespace**: A string that prevents scripts from colliding by name.  
**@version**: The expected version number (0.1, 0.0.1, 1.0, etc.), which helps the browser extension update the script
when a new version is available.  
**@description**: A short description of the script.  
**@author**: The author's name or pseudonym.  
**@match**: An expression that specifies which pages the script will run on.  
**@grant**: The special permissions the script needs.  

For more information about the “header” or Metadata Block, along with some examples, visit the <a href="https://wiki.greasespot.net/Metadata_Block" target="_blank">official documentation</a>.

The **content** has a fairly simple structure: it is an anonymous function that runs after the page has finished
loading. This ensures that we can interact with the page without worrying that it hasn't been rendered yet; we'll put
our code inside it.

The best way to reinforce what we've learned is to look at a real example. Here's a small script I made so that anyone
who wants to buy things on Amazon Spain through my referral link never has to add it manually again.

<a href="https://github.com/sergiosusa/my-user-scripts/blob/master/stores/my-amazon-affiliate.user.js" target="_blank">My Amazon Affiliate</a>