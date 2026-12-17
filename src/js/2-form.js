const form = document.querySelector('.feedback-form');
const storageKey = 'feedback-form-state';
const formState = { email: '', message: '' };

const savedState = localStorage.getItem(storageKey);
if (savedState) {
  try {
    const saved = JSON.parse(savedState);
    for (const name of Object.keys(formState)) {
      const value = saved?.[name];
      formState[name] = typeof value === 'string' ? value.trim() : '';
      form.elements[name].value = formState[name];
    }
  } catch {
    localStorage.removeItem(storageKey);
  }
}

form.addEventListener('input', event => {
  const { name, value } = event.target;
  formState[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });
  localStorage.removeItem(storageKey);
  form.reset();
  formState.email = '';
  formState.message = '';
});
