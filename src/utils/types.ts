export type MagicWordsApiData = {
  dialogue: Array<DialogueLine>;
  emojies: Array<EmojiData>;
  avatars: Array<AvatarData>;
};

export type DialogueLine = {
  name: string;
  text: string;
};

export type EmojiData = {
  name: string;
  url: string;
};

export type AvatarData = {
  name: string;
  url: string;
  position: string;
};
