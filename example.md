---
title: POuL sli.dev theme
info: |
  Politecnico Open unix Labs official sli.dev theme
keywords: slidev,theme,slidev-theme,POuL
sourceCode: https://gitlab.poul.org/corsi/templates/slidev-theme.git
license: CC-BY-SA-4.0

credits:
  - name: Richard Stallmann
    email: info@poul.org
  - name: Linus Torvalds
    email: linus@poul.org
    role: [author, speaker]

theme: ./

#####
layout: intro-classic
hideInToc: true
class: text-center
---

# Politecnico Open unix Labs

## [sli.dev](https://sli.dev/) theme

---
hideInToc: true
---

<Toc/>

---
layout: center
---

# Layouts

---
title: layout `intro-classic`
level: 2
layout: intro-classic
class: w-full h-full
---

<LayoutLabel layout="intro-classic"/>

<SlotHighlight class="w-full h-full">

This area is a layout slot

`Slots` is a capability inherited from [Vue.js](https://vuejs.org/guide/components/slots.html)

You can put what you want here

</SlotHighlight>

---
layout: intro-classic
class: text-center
hideInToc: true
---

<a href="https://poul.org/courses/git/" class="flex justify-center border-0! items-center">
    <carbon-logo-git class="text-13 text-[#f14e32] relative top-[5px]" />
    <h3 class="text-10! font-bold">
      <span class="text-[#f14e32]">git</span> course 2026
    </h3>
</a>

<h1 class="text-20! mt-6">
    <span class="text-[#f14e32]">git</span> advanced
</h1>

---
title: layout `outro-classic`
level: 2
layout: outro-classic
class: flex-1
---

<LayoutLabel layout="outro-classic"/>

<SlotHighlight class="w-full h-full area-highlight-red">
</SlotHighlight>

---
layout: outro-classic
hideInToc: true
---

<a href="https://poul.org/courses/git/" class="flex justify-center border-0! items-center">
    <carbon-logo-git class="text-10 text-[#f14e32] relative top-[5px]" />
    <h3 class="text-8! font-bold">
      <span class="text-[#f14e32]">git</span> course 2026
    </h3>
</a>

<h1 class="text-10! mt-2 text-center">
    <span class="text-[#f14e32]">git</span> advanced
</h1>

---
title: layout `center`
level: 2
layout: center
---

<LayoutLabel/>

<SlotHighlight class="w-[500px] h-[200px]">

In this layout the content is centered  
`vertically` and `horizontally`

</SlotHighlight>

---
title: layout `center-h`
level: 2
layout: center-h
---

<LayoutLabel/>

<SlotHighlight class="w-[500px] h-[200px]">

In this layout the content is centered `horizontally`

</SlotHighlight>

---
title: layout `steps`
level: 2
layout: steps
classMain: w-full
classContent: flex-1 w-full
---

<LayoutLabel/>

<SlotHighlight class="w-full h-[100px]">

This slot should be used to contain constant content for all the steps

</SlotHighlight>

::steps::

<SlotHighlight slot="steps" class="w-full h-[150px]  area-highlight-blue">

This slot contains the list of the previous steps
</SlotHighlight>

::content::

<SlotHighlight slot="content" class="w-full h-full area-highlight-red">

Here you can put the content of the current step

</SlotHighlight>

---
layout: center
---

# Components

---
level: 2
layout: center-h
---

## Component `SlidesQRCode`

```vue
<SlidesQRCode />
```

<SlidesQRCode />

---
level: 2
layout: center-h
---

## Component `NoteBox`

```vue
<NoteBox>
  [...]
</NoteBox>
```

<NoteBox class="w-[80%]">

`<NoteBox>[...]</NoteBox>`

</NoteBox>

<NoteBox level="Info" class="w-[80%]">

`<NoteBox level="Info">[...]</NoteBox>`

</NoteBox>

<NoteBox level="Warning" class="w-[80%]">

`<NoteBox level="Warning">[...]</NoteBox>`

</NoteBox>

<NoteBox level="Alert" class="w-[80%]">

`<NoteBox level="Alert">[...]</NoteBox>`

</NoteBox>
