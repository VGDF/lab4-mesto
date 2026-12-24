const cardTemplate = document.querySelector('#card-template');

const getTemplate = () => cardTemplate.content.querySelector('.card').cloneNode(true);

export const likeCard = (likeButton) => {
  const isLiked = likeButton.classList.toggle('card__like-button_is-active');
  likeButton.setAttribute('aria-pressed', String(isLiked));
};

export const deleteCard = (cardElement) => {
  cardElement.remove();
};

export const createCard = (cardData, { onLike, onDelete, onPreview }) => {
  const cardElement = getTemplate();
  const cardImage = cardElement.querySelector('.card__image');
  const likeButton = cardElement.querySelector('.card__like-button');

  cardImage.src = cardData.link;
  cardImage.alt = cardData.name;
  cardElement.querySelector('.card__title').textContent = cardData.name;

  likeButton.addEventListener('click', () => onLike(likeButton));
  cardElement.querySelector('.card__delete-button').addEventListener('click', () => onDelete(cardElement));
  cardElement.querySelector('.card__image-button').addEventListener('click', () => onPreview(cardData));

  return cardElement;
};
