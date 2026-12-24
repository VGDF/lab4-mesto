const getUsername = (profileUrl) => new URL(profileUrl).pathname.split('/')[1];

export const showGithubLink = (linkElement, profileUrl) => {
  const username = getUsername(profileUrl);

  linkElement.href = profileUrl;
  linkElement.textContent = username;
  linkElement.setAttribute('aria-label', `GitHub автора: ${username}`);
  linkElement.hidden = false;
};
