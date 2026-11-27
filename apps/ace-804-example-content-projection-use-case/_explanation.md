### Content Projection Use Case

Note the use of the custom schema selectors for the announcements
directive to show a sense of customization to the custom transclusion
directives.

- `CUSTOM_ELEMENTS_SCHEMA` is being imported from @angular/core and
  being put in at the module level as a 'schema'. It is required to
  allow for the custom selectors created by the Announcements
  directive
- `NO_ERRORS_SCHEMA` is somewhat a valid choice as well, but also
  more of a hack for this particular case of custom selectors. It is
  more of a hack in this case since it will stop all errors resulting
  from the selector element names
