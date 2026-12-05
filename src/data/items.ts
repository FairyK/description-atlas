import type { Item } from '../types';
import { bee } from './items/bee';
import { corn } from './items/corn';
import { eiffel } from './items/eiffel';
import { jeans } from './items/jeans';
import { prince } from './items/prince';
import { rainbow } from './items/rainbow';

/** 按难度从低到高排列，入门条目在前。 */
export const ITEMS: Item[] = [corn, jeans, bee, rainbow, eiffel, prince];
