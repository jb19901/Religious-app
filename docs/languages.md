# Languages

Both editions can switch between the five most-spoken languages in US homes (US Census, American Community Survey):
English, Spanish, Chinese (Simplified), Tagalog and Vietnamese. The app starts in the phone's language when it is one of these,
and the person can change it on the welcome screen or in **Me → Language**. The choice is shared by both editions.

## Where the text lives

| What | File | Who should check it |
| --- | --- | --- |
| Catholic prayers, mysteries and their fruits, Angelus, Stations, examen | `src/catholic/texts.ts` | Catholic advisor plus a native speaker per language |
| Menus, buttons, reminders, season names | `src/i18n/es.ts`, `zh.ts`, `tl.ts`, `vi.ts` | Native speaker per language (Muslim terms: Muslim advisor) |
| How lookup works | `src/core/i18n.tsx` | — |

Screen text stays in English in the code (`tt('Good morning')`) and is looked up by that English text. Anything missing from
a dictionary shows in English, so a new screen never breaks; add the line to each dictionary when you add English text.

## Prayer sources (for the advisor)

The prayers use the traditional wording parishes already pray in each language, not fresh translations:

- **Spanish**: common Latin American / US Hispanic wording (Padre Nuestro, Dios te salve María, Gloria, La Salve, Ángelus).
- **Chinese**: Simplified characters, wording used by mainland and Hong Kong Catholics (天主经, 圣母经, 圣三光荣经, 又圣母经, 三钟经).
  Taiwan and many US parishes print Traditional characters and some older wording; a Traditional Chinese option can be added.
- **Tagalog**: traditional Filipino wording (Ama Namin, Aba Ginoong Maria, Luwalhati, Aba Po Santa Mariang Hari, Orasyon).
- **Vietnamese**: traditional prayer-book wording (Kinh Lạy Cha, Kinh Kính Mừng, Kinh Sáng Danh, Kinh Lạy Nữ Vương, Kinh Truyền Tin).

Wording still differs between countries and dioceses, so every text is marked for review. The Morning Offering, the examen
steps and the fruits of the mysteries are our own translations of the English.

## Not translated yet

- Saint names on the Today screen (each language has its own spellings; best taken from an approved calendar).
- Prayer calculation method names and city names (proper names).
- The "For advisor review" and "Guess" markers and the prototype tools in Me, which are removed before launch.
- Store listings (App Store and Play Store descriptions) are separate and not part of this change.
