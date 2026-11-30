// Demo code for Done Gate (Codegeist 2026): shows an error message for invalid credentials.
export function loginErrorMessage(result) {
  return result && result.ok === false ? 'Invalid email or password.' : '';
}
