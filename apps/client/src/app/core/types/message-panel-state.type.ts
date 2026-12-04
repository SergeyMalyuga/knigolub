import { MessagePanelMode } from './message-panel-mode.type';
import { Message } from '@knigolub/shared';

export interface MessagePanelState {
  mode: MessagePanelMode;
  message: Message;
}
