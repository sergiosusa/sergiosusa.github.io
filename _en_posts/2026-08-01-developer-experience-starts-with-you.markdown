---
title: Developer Experience Starts with You
date: 2026-08-01 10:00:00 +0300
description: 'Efficiency is not just about using AI; choosing the right tools can make all the difference.'
img: la-developer-experience-empieza-por-ti.webp
img-cover: la-developer-experience-empieza-por-ti-cover.webp
tags: [ developer ]
category: desarrollo-de-software
ref: developer-experience-starts-with-you
---

For years, I've heard teams, departments, and companies talk about how to improve “Developer Experience.” If you're
not familiar with the term, here's the modern definition:

<blockquote class="blockquote mt-3 p-3">
    <p class="text-muted mb-0 font-italic">
    "Developer Experience refers to the lived experience of developers as they interact with the tools, processes, and 
    environment necessary to build software."
<br/>
<br/>
— ACM / DX Core Framework
</p>
</blockquote>

The definition tries to encompass issues ranging from interactions with business stakeholders to the environment in
which those interactions take place during software development. There's one area every developer has complete
control over: using the fundamental tool for software development. (No, it's not AI—I know many of you expected that.)
I'm talking about your local machine.

Mastering the development environment you use every day is probably one of the most neglected areas, and one where we
lose the most time. I'm not going to debate which technology you should use, because that discussion helps no one. What
I do want to emphasize is that you should always look for the best and most efficient way to use it.

After hundreds of hours spent working alongside development teams, I've found that the following are some of the most
critical and easiest things to improve:

### Not using keyboard shortcuts

Every operating system and IDE has hundreds of shortcuts that let you work efficiently (if yours doesn't, it may be
time to switch). For example, formatting a class, creating an interface and implementing its skeleton, or removing
unused imports. These tasks should take seconds. If you have to search for the options in menus that aren't easy to
reach and lose two or three minutes each time, you'll eventually waste hours of productivity.

On Mac, for example, there's an app that turns Caps Lock (a key whose existence I still don't understand) into a magic
key you can use with a whole set of shortcuts. Under the hood, it simulates pressing Ctrl + Command + Option + Fn
(nearly impossible to do with one hand), so it doesn't conflict with existing shortcuts. The app is called
[Hyperkey](https://hyperkey.app/){:target="_blank" rel="noopener"}.

In my case, I've configured this new key to organize my windows (using another program I'll mention later):

<div class="center-text">
    <img height="600px" alt="Keyboard shortcuts" src="{{site.baseurl}}/assets/images/blog/la-developer-experience-empieza-por-ti-1.webp" />
</div>
<br/>
At this point, the only limit is your imagination.

### Excessive mouse use (or, worse, the trackpad)

The mouse may be the best peripheral ever created for tasks that don't involve writing. Unfortunately, developers do
most of their work by writing, so every time you move your hand to the mouse, you lose time. You can probably do
everything you need during the day more efficiently with the keyboard. If you can't, then the first point above isn't
being addressed.

For example, IntelliJ IDEA (a Java IDE from JetBrains) has a panel that shows project files in the familiar tree
view. Some people use the mouse to click the dash that collapses the section whenever they want to hide it, then click
the icon to open it again. This may seem insignificant, but if you do it two hundred times in a day, it adds up.

The solution is simply to use the keyboard shortcut `Cmd + 1` (on Mac).

### Missing tools for everyday tasks: clipboard managers, password managers, window managers, and more

For Mac users (there's also a Windows version), I can sum this point up in one name: [Raycast](https://www.raycast.com/){:target="_blank" rel="noopener"}.

Mac has one of the worst app launchers and file-search tools I've seen (Spotlight). It tries to complement Finder, the
file manager, which is also terrible. In the end, it's one limping system helping another blind one.

Raycast turns Spotlight into something useful. It includes a whole window-management system and a clipboard manager;
you can even create scripts to automate tasks in several languages and use text snippets (for example, typing `#task`
automatically replaces it with a task template). In fact, the options are limitless, since it has a plugin system to
extend its features.

There are other similar tools on the market, but the important thing is to use one that solves these limitations and
speeds up these tasks.

### Using inefficient communication tools

All meeting tools let you share your screen, send files, and have conversations, so I take these features for granted
as the bare minimum for a communication tool.

At SEAT CODE, we usually pair program by default. It's much more convenient when the communication tool we use can at
least annotate the session driver's screen. This saves a lot of time when pointing out specific areas, rather than
having to describe and locate them using words.

I mention this feature because, curiously, it's not very common. I only know two tools that offer it out of the box:
Zoom and Slack huddles.

#### Conclusion

There are probably other things to improve in every specific situation. The purpose of this article is to give common
examples of how we lose efficiency by using the available tools poorly—or not using them at all—and to encourage the
critical thinking that can change the way we work for the better and make work more enjoyable.