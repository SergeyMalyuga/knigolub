import { NewMention } from '@knigolub/shared';

export interface UpdateMessageInput {
  text: string;
  mentions: NewMention[];
}
