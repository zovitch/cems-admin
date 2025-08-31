/**
 * Creates a filter function for React-Admin inputs that converts a search text into a query object.
 * This function is particularly useful for AutocompleteInput, ReferenceInput, and similar components
 * that require a filterToQuery prop to customize the filtering behavior.
 *
 * @param {string} field - The name of the field to filter on
 * @returns {Function} A filter function that takes searchText and returns a query object
 * with case-insensitive 'like' filtering for the specified field. Returns undefined if
 * searchText is empty.
 *
 * @example
 * // Usage with AutocompleteInput
 * <AutocompleteInput source="author_id" reference="authors" filterToQuery={filterToQuery('name')} />
 *
 * @see {@link https://marmelab.com/react-admin/AutocompleteInput.html#filtertoquery|React-Admin AutocompleteInput docs}
 * @see {@link https://loopback.io/doc/en/lb4/Where-filter.html#regular-expressions|Loopback filtering with regular expressions}
 */
export function filterToQuery(field) {
  return (searchText) =>
    searchText && {
      [field]: { like: searchText, options: 'i' },
    }
}

// https://marmelab.com/react-admin/AutocompleteInput.html#filtertoquery
// https://stackoverflow.com/questions/74167845/react-admin-referenceinput-and-autocomplete-not-showing-result-as-i-type-in/74198931#74198931
// https://loopback.io/doc/en/lb4/Where-filter.html#regular-expressions
