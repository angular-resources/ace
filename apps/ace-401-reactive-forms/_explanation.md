## Reactive forms

It's easy to initially think of forms as an occasional feature; maybe
your application has a form or two. But we have found that enterprise
applications typically have numerous forms, and even other kinds of
applications often have screens which, upon careful consideration, are
best developed as a form even if they don't look subjectively like a
form.

### Control groups

Controls can be grouped in to control groups, hierarchically. A form
is a control group, but not all control groups are forms.

### FormBuilder

FormBuilder is a high level, concise API to construct form groups etc.

The documentation is less bad now, and incidentally Cory recently
published a nice easy example:

https://coryrylan.com/blog/angular-2-form-builder-and-validation-management

https://medium.com/@jecelynyeen/building-model-driven-form-with-latest-technique-in-angular-2-rc-4-b825ef780b8e#.ko656r30x

### ngSubmit

- Always use ngSubmit
- It prevents submitting the form as HTML form -- which will happen if
  you use a naïve (submit) event talk and your code errors.

### invalid vs !valid

Defensively use !control.valid vs control.invalid for functionality like
disabling buttons. This is due to the possible asynchronous nature of these
boolean properties; so, if a validator is 'pending' it will enable the button
which would be unintended. If the button relies on '!valid' then it will stay
disabled until the form is valid (and/or not pending a validation).
