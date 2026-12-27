// The note for each stop. Every line is [text, source].
// source is one of:
//   'Acts 17:1-9'                        a Scripture passage; it becomes a link
//   'Words to show|https://address'      any other text that can be opened
//   'Historians'                         reconstruction
//   'Tradition'                          local belief
// Optional: ancient (older name), period, came, know.
window.NOTES = {
  second: { name: 'SAMPLE Second stop', ancient: 'SAMPLE', period: 'SAMPLE journey or period, about AD 100',
    did: [['SAMPLE what the text says.', 'Psalm 122:1'], ['SAMPLE what scholars infer.', 'Historians']],
    came: [['SAMPLE how they got here.', 'Tradition']],
    know: [['SAMPLE something to look for at the site.', 'Historians']] }
};
// Days with a stop that has no real link to the theme: one plain line, by day number
window.NOTES_NONE = {
  1: 'SAMPLE plain statement that the sources do not mention this stop.'
};
