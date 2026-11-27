# ng-container

`<ng-container>` is a grouping syntax recognized by the Angular template
parser. It's useful when there's no existing element to attach a
structural directive to, or when adding a new `<div>` or `<span>` might
cause other problems.

Despite its appearance, it isn't a component or directive. After Angular
has parsed the template, all that's left behind in the DOM is a comment.

## "Glossary of Useful Terms" example

`<ng-container>` is also useful when there's not a single obvious
element where an `*ngFor` or `*ngIf` can be attached. In this case, it's
a `<dl>` (what we used to call a "definition list"):

> The HTML `<dl>` element encloses a list of groups of terms and
> descriptions. Common uses for this element are to implement a glossary
> or to display metadata (a list of key-value pairs).
>
> <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl>

The odd thing about `<dl>` elements is that, unlike, say, `<ul>` or
`<ol>`, their list items aren't single HTML elements. They're usually
pairs of elements, a `<dt>` ("term") and a `<dd>` ("definition"). That
means that if you're trying to use an `*ngFor` to generate such a list,
there's not a single element to attach it to. `<ng-container>` solves
this problem easily, as the example shows.

## "Important Programming Languages" example

Although Angular's template parser will do its best to help you get away
with it, you're not supposed to just wrap a `<div>` around a group of
table rows to turn them on or off. It's illegal HTML, and can cause the
browser to render the table in bizarre (and inconsistent) ways.

There's no such concern with `<ng-container>`, since the only thing left
behind after the template parser finishes processing an `<ng-container>`
is a comment.

## Sentence example

The slider controls the "descriptiveness" -- that is, the number of
adjectives used -- in the following two sentences, one created with
`<span>`s and the other with `<ng-container>`s. The logic in both is the
same; only the choice of `<span>` or `<ng-container>` is different.

Try commenting out the `p > span` rule in the CSS file to show how the
apparently-innocuous `<span>`s affect the first sentence, but the
`<ng-container>`s don't harm the second.

## Resources

Using <ng-container> with structural directives
<https://angular.dev/guide/templates/ng-container#using-ng-container-with-structural-directives>
