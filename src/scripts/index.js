import { initialCards } from './cards.js';
import { createCard, deleteCard, likeCard } from './components/card.js';
import { closeModalWindow, openModalWindow, setCloseModalWindowEventListeners } from './components/modal.js';
import { showGithubLink } from './components/portfolioLinks.js';
import { clearValidation, enableValidation } from './components/validation.js';

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
};

const placesList = document.querySelector('.places__list');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const profileGithub = document.querySelector('.profile__github');

const profilePopup = document.querySelector('.popup_type_edit');
const profileForm = profilePopup.querySelector('.popup__form');
const profileNameInput = profileForm.querySelector('.popup__input_type_name');
const profileDescriptionInput = profileForm.querySelector('.popup__input_type_description');
const profileGithubInput = profileForm.querySelector('.popup__input_type_github');

const cardPopup = document.querySelector('.popup_type_new-card');
const cardForm = cardPopup.querySelector('.popup__form');
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name');
const cardLinkInput = cardForm.querySelector('.popup__input_type_url');

const avatarPopup = document.querySelector('.popup_type_avatar');
const avatarForm = avatarPopup.querySelector('.popup__form');
const avatarInput = avatarForm.querySelector('.popup__input_type_url');

const imagePopup = document.querySelector('.popup_type_image');
const popupImage = imagePopup.querySelector('.popup__image');
const popupCaption = imagePopup.querySelector('.popup__caption');

const handleCardPreview = ({ name, link }) => {
  popupImage.src = link;
  popupImage.alt = name;
  popupCaption.textContent = name;
  openModalWindow(imagePopup);
};

const cardHandlers = {
  onLike: likeCard,
  onDelete: deleteCard,
  onPreview: handleCardPreview,
};

const handleProfileOpen = () => {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  profileGithubInput.value = profileGithub.href;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profilePopup);
};

const handleProfileSubmit = (evt) => {
  evt.preventDefault();
  profileTitle.textContent = profileNameInput.value;
  profileDescription.textContent = profileDescriptionInput.value;
  showGithubLink(profileGithub, profileGithubInput.value);
  closeModalWindow(profilePopup);
};

const handleCardOpen = () => {
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  openModalWindow(cardPopup);
};

const handleCardSubmit = (evt) => {
  evt.preventDefault();
  placesList.prepend(createCard({ name: cardNameInput.value, link: cardLinkInput.value }, cardHandlers));
  closeModalWindow(cardPopup);
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
};

const handleAvatarOpen = () => {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  openModalWindow(avatarPopup);
};

const handleAvatarSubmit = (evt) => {
  evt.preventDefault();
  profileAvatar.style.backgroundImage = `url("${new URL(avatarInput.value).href}")`;
  closeModalWindow(avatarPopup);
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
};

document.querySelector('.profile__edit-button').addEventListener('click', handleProfileOpen);
document.querySelector('.profile__add-button').addEventListener('click', handleCardOpen);
profileAvatar.addEventListener('click', handleAvatarOpen);

profileForm.addEventListener('submit', handleProfileSubmit);
cardForm.addEventListener('submit', handleCardSubmit);
avatarForm.addEventListener('submit', handleAvatarSubmit);

document.querySelectorAll('.popup').forEach(setCloseModalWindowEventListeners);

placesList.append(...initialCards.map((cardData) => createCard(cardData, cardHandlers)));

enableValidation(validationSettings);
