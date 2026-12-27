import { Grade, Question } from '../types';
import { RULES } from './hype/rules';

// チャンス問題（1プレイに1問だけの追加問題）。「÷2」か「×10〜×10000」を、えらんだレベルより少しむずかしめに出す。
// 答えは入力欄の上限（6桁）におさめる。成績（ランク・全問正解・レベル調整）には数えない。

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const half = (num1: number): Question => ({ num1, num2: 2, op: 'div', answer: num1 / 2, chance: true });

const zeros = (num1: number, num2: number): Question => ({
  num1,
  num2,
  op: 'mul',
  answer: num1 * num2,
  chance: true,
  // いつものヒント（一の位）だと「0」としか言えないので、0 の数を教える
  hint: `うしろに 0 が ${String(num2).length - 1}こ ふえるよ！`,
});

export const generateChanceQuestion = (grade: Grade): Question => {
  const isHalf = Math.random() < 0.5;
  if (grade <= 2) return isHalf ? half(random(2, 10) * 2) : zeros(random(2, 9), 10);
  // どの位も偶数（くり下がりなしで半分にできる）
  if (grade <= 4) {
    if (isHalf) return half(random(1, 4) * 20 + random(0, 4) * 2);
    return Math.random() < 0.5 ? zeros(random(2, 9), 100) : zeros(random(11, 99), 10);
  }
  if (grade <= 6) return isHalf ? half(random(11, 49) * 2) : zeros(random(11, 99), 100);
  if (grade <= 8) return isHalf ? half(random(50, 499) * 2) : zeros(random(11, 99), 1000);
  return isHalf ? half(random(500, 4999) * 2) : zeros(random(11, 99), 10000);
};

/** チャンス問題を入れる位置（questions の添字）。れんしゅうは後半で、あとに1問以上のこす（ボーナスタイムを使えるように） */
export const chanceIndex = (count: number, challenge: boolean) =>
  challenge ? random(RULES.chance.challengeFrom, RULES.chance.challengeTo) : random(Math.ceil(count / 2), count - 1);
