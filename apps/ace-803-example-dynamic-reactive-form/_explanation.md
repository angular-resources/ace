## Dynamic Reactive Forms

It's easy to generate reactive forms dynamically.

In this example, some metadata (the example schema) is used to generate
the labels and input elements for a form, and to attach the appropriate
validation criteria to each input element. If any element is invalid
after the user has touched it, the relevant error message(s) are shown
next to the element.

A few things to note:

- "Schema" isn't an Angular term; it's just what we're calling the
  collection of per-field details in this particular example.

- We've kept this example simple by including the schema in the source
  code, but in a real application, it would probably be fetched from an
  external source. The form would still be created the same way.

- We're dynamically generating the entire form, but it's also easy to
  generate just a portion, then specify the rest with the usual static
  elements.

- Although this example only shows input elements, the same techniques
  work for other kinds of controls like `<select>` and `<textarea>`, and
  even for custom Angular components.

- This can get a lot more complex if necessary. FormGroup objects can be
  nested, for example, and FormArray can be used to handle things like
  lists of elements in a specific order.

Dynamic Forms Guide:
<https://angular.dev/guide/forms/dynamic-forms>
