import { TITLES_SIMPLE_NEWSLETTER_SING_UP } from '../const/titles';
import { SimpleNewsletterSignUpCreate } from '../model/simple-newsletter-sign-up-create';
import createNestedOrdinaryModalCommandComponent from '../../../app-infrastructure/modal-commands/create-nested-ordinary-modal-command-component';

export const CreationCommandWrapper = createNestedOrdinaryModalCommandComponent(
  TITLES_SIMPLE_NEWSLETTER_SING_UP.create,
  SimpleNewsletterSignUpCreate,
  'creation-command-wrapper',
  {}
);
