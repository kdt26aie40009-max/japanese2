/** かな表（タイムアタックで使用）：[文字, ローマ字] */
(function () {
  const romaji = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');
  const hira = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'.split('');
  const kata = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'.split('');

  // 濁音・半濁音（ひらがな）。ぢ・づ は じ・ず と読みが同じで選択肢が重なるため入れない
  const daku = 'がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ'.split('');
  const dakuRomaji = 'ga gi gu ge go za ji zu ze zo da de do ba bi bu be bo pa pi pu pe po'.split(' ');

  // 拗音（ひらがな）。ぢゃ行は じゃ行 と読みが同じため入れない
  const youonRows = [['き', 'ky'], ['し', 'sh'], ['ち', 'ch'], ['に', 'ny'], ['ひ', 'hy'], ['み', 'my'], ['り', 'ry'],
    ['ぎ', 'gy'], ['じ', 'j'], ['び', 'by'], ['ぴ', 'py']];
  const youon = [];
  youonRows.forEach(([head, r]) => [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].forEach(([small, v]) => youon.push([head + small, r + v])));

  IJC.registerData('kana', {
    hiragana: hira.map((k, i) => [k, romaji[i]]),
    katakana: kata.map((k, i) => [k, romaji[i]]),
    dakuten: daku.map((k, i) => [k, dakuRomaji[i]]),
    youon
  });
})();
