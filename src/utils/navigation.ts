export type View = 'grid' | 'onboarding';

export const navigateTo = (view: View) => {
  window.dispatchEvent(new CustomEvent('navigate', { detail: view }));  
};
