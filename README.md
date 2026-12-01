# juanfladino.github.io

Personal website of Juan Felipe Ladino: https://juanfladino.github.io

A plain static site, with no build step.

- `index.html`: all the text. Each paper is one `<article class="paper">` block; copy a block to add a paper.
- `assets/css/site.css`: colours, fonts and layout. The colours are the variables at the top.
- `assets/js/site.js`: opens and closes the abstracts.
- `images/`: the portrait and, later, one figure per paper. To show a figure, add
  `<a class="paper__figlink" href="images/NAME.png" target="_blank"><img class="paper__fig" src="images/NAME.png" alt="Short description"></a>` as the first line inside that paper's block.

The previous Jekyll (AcademicPages) version of the site is still in this repository's history (commit e412a72).
