## Template reference variables

"A template reference variable is often a reference to a DOM element
within a template. It can also be a reference to an Angular component or
directive or a web component."

https://angular.dev/guide/templates/reference-variables

This is especially helpful when interacting with non-Angular code. For
a good example in class, we could load up some jQuery plug-in.

We used to cover this topic in the early steps around how templates
work, but found it was needlessly confusing and distracting there. It
is an advanced topic that you should learn after getting through all
of the basics, when you are ready to do integration between Angular
and other things.

These vars are also use together with @ViewChild(). Add a template
reference variable in that element, i.e. `<img #myImg>`, and then you
can reference it in your component with

    @ViewChild('myImg') myImage;
