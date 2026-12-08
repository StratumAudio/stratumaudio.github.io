# ZENITH GP5 · Quick User Guide / Guide rapide

**STRATUM AUDIO** · Custom firmware for the Valeton GP-5 · Version 0.3.8

[English](#english) · [Français](#français)

---

## English

### 1. Install

> **Back up first.** Installing ZENITH GP5 replaces Valeton's presets.

1. Download `GP-5_ZENITH-GP5_0.3.8.bin` from the [Releases](https://github.com/StratumAudio/stratumaudio.github.io/releases) page.
2. Plug the GP-5 into your computer with a USB cable.
3. In **Chrome or Edge**, open the [OpenGP5 web flasher](https://opengp5.github.io/flasher/) and click **Connect**.
4. Upload the `.bin` file and click **Flash**. Don't unplug the pedal until it's done.
5. The pedal restarts in ZENITH GP5.

**Stuck at 0 %?** Some GP-5 units have a fault in Valeton's DSP updater. See the
[J7 recovery guide (OpenGP5)](https://github.com/OpenGP5/OpenGP5/blob/main/docs/platform/j7-recovery.md).
**Back to Valeton:** flash Valeton's V1.0.6 with the same flasher.

### 2. The three modes

Pick the mode in **MENU > Mode**. The LED shows which one is active.

| Mode | LED | What it does |
|---|---|---|
| **INTERFACE** | white | Dry guitar to USB; the computer's return comes out the outputs. For guitar software on a computer or tablet. |
| **INT + PRE** | green | The pedal plays drop tune, drive and boost first and sends that sound to USB; the software's return comes out the outputs. |
| **ACOUSTIC** | light amber | The pedal on its own: the ZENITH Acoustic Station (drop tune, EQ, comp, body IR, chorus, reverb, boost). Latency about 5.3 ms. |

USB audio: 48 kHz, 16-bit, 2 in / 2 out, no driver needed. The pedal shows up as **OpenGP5**.
**DRY MIX** is off by default: while the computer plays, you only hear its return.

### 3. Controls

| Control | INTERFACE | INT + PRE | ACOUSTIC |
|---|---|---|---|
| **Foot switch** tap | tuner on / off | drop tune on / off | drop, one effect, or A/B between two slots (MENU > Foot switch) |
| **Foot switch** hold 1 s | — | tuner | tuner |
| **PARA** turn or click | QUICK | QUICK | QUICK |
| **PARA** hold | MENU | MENU | MENU |
| **Volume** knob | output level (USB unchanged) | output level | output level |

While the drop tune is on, the LED is **light blue**. The tuner mutes the outputs and USB.

### 4. QUICK edits

From the home screen, turn or click **PARA**:

- **Turn** to choose a setting, **click** to adjust it, **click** again when done.
- Back to the home screen after 4 s.
- An effect that is off shows **(OFF)** in grey.

| Mode | QUICK settings |
|---|---|
| INTERFACE | Output, Dry mix |
| INT + PRE | Drop (st), Drive, Tone, Drive level (dB), Boost level (dB), Output (dB) |
| ACOUSTIC | EQ depth (%), Comp (dB), IR mix (%), Chorus speed (Hz), Chorus depth, Reverb mix (%) |

### 5. MENU

Hold **PARA** to open the MENU (hold again to leave). Turn to choose, click to open or adjust.

Mode · Output (dry mix, level) · Slots · Body IR · Learn · EQ · Comp · Chorus · Reverb · Drop · Foot switch · Tuner ·
Boost (ACOUSTIC) / PRE (INT + PRE) · About

Menu changes are saved automatically about 2 s later (you may hear a short glitch in ACOUSTIC while it saves).
Foot switch changes are never saved, so they never glitch.

### 6. ACOUSTIC Station

Chain: **DROP > EQ > COMP > learned notches > BODY IR > CHORUS > REVERB > BOOST > LEVEL**

- **Drop tune:** -1 to -5 st.
- **EQ:** low cut, high cut, boom, quack, air, notch, EQ depth, phase.
- **COMP:** ZENITH's acoustic compressor (no look-ahead).
- **Body IR:** Classic DR, J45, J200C, Parlor A, and USER 1 to 3. IR mix 0 to 100 %.
- **Reverb:** Room, Stage, Hall.
- **5 slots:** MENU > Slots. Click a slot to load it; **Save to n** asks before it saves.
  The home screen shows **SLOT n**, with **\*** when it has changed.

### 7. LEARN (ACOUSTIC)

Let the pedal fit the EQ and compressor to your guitar:

1. **MENU > Learn**, click to start.
2. Play normally (chords, single notes, soft and loud) for about 35 s: 20 s for the EQ, then 15 s for the COMP.
   Only playing counts; silence doesn't.
3. Turn to read the results. **Click** keeps them, **hold** undoes them.
   If it heard too little, it shows **PLAY LONGER** and changes nothing.

LEARN sets: low / high cut, boom, quack, air, up to 5 ringing resonances, and the comp's threshold, ratio, attack,
release, makeup and boom control. Then save the slot.

### 8. Your own body IRs (IR LOADER)

Needs ZENITH GP5 0.3.6 or later, and **Chrome or Edge** (Safari and Firefox can't talk to the pedal).

1. Open the [IR LOADER](https://stratumaudio.github.io/ir-loader/) and plug the pedal in with USB. Click **Connect**.
2. Drop any WAV (any sample rate or length, mono or stereo). It's converted to 48 kHz, 1024 samples, and matched to the
   built-in bodies' loudness. Check its frequency response.
3. Name it (10 characters max), pick **USER 1, 2 or 3**, click **Send**.

The sound pauses for a moment while the pedal writes, then the new IR fades in. No reboot.
An empty USER slot plays flat (no body), never silent. Each slot can be deleted from the page.

### 9. Tuner

Hold the foot switch 1 s (tap it in INTERFACE). **MENU > Tuner**:

- **Looks:** Pedal, LED bars, LED arc, LED combo.
- **Tints:** Spectrum, Direction, Amber, B/W, B/W inverted.
- **A4:** 430 to 450 Hz.

LED: green in tune, amber close, red far (or purple, if you pick it).

### 10. About

**MENU > About** shows the version, the load of both chips (click to reset the peaks), lost link blocks and credits.

---

## Français

### 1. Installation

> **Faites une sauvegarde d'abord.** L'installation de ZENITH GP5 remplace les préréglages de Valeton.

1. Téléchargez `GP-5_ZENITH-GP5_0.3.8.bin` depuis la page [Releases](https://github.com/StratumAudio/stratumaudio.github.io/releases).
2. Branchez la GP-5 à votre ordinateur avec un câble USB.
3. Dans **Chrome ou Edge**, ouvrez l'[outil d'installation web OpenGP5](https://opengp5.github.io/flasher/) et cliquez sur **Connect**.
4. Téléversez le fichier `.bin` et cliquez sur **Flash**. Ne débranchez pas la pédale avant la fin.
5. La pédale redémarre sous ZENITH GP5.

**Bloqué à 0 %?** Certaines GP-5 ont un défaut dans le programme de mise à jour DSP de Valeton. Voir le
[guide de récupération J7 (OpenGP5)](https://github.com/OpenGP5/OpenGP5/blob/main/docs/platform/j7-recovery.md).
**Revenir à Valeton :** installez la version V1.0.6 de Valeton avec le même outil.

### 2. Les trois modes

Choisissez le mode dans **MENU > Mode**. Le témoin lumineux indique le mode actif.

| Mode | Témoin | Ce qu'il fait |
|---|---|---|
| **INTERFACE** | blanc | La guitare sans effet va au USB; le retour de l'ordinateur sort aux sorties. Pour les logiciels de guitare sur ordinateur ou tablette. |
| **INT + PRE** | vert | La pédale applique d'abord l'accordage abaissé, l'overdrive et le boost, puis envoie ce son au USB; le retour du logiciel sort aux sorties. |
| **ACOUSTIC** | ambre pâle | La pédale toute seule : la station acoustique ZENITH (accordage abaissé, égaliseur, compresseur, IR de caisse, chorus, réverbération, boost). Latence d'environ 5,3 ms. |

Audio USB : 48 kHz, 16 bits, 2 entrées / 2 sorties, sans pilote. La pédale s'affiche sous le nom **OpenGP5**.
Le **DRY MIX** est désactivé par défaut : quand l'ordinateur joue, vous n'entendez que son retour.

### 3. Commandes

| Commande | INTERFACE | INT + PRE | ACOUSTIC |
|---|---|---|---|
| **Commutateur** touche | accordeur on / off | accordage abaissé on / off | accordage, un effet, ou A/B entre deux mémoires (MENU > Foot switch) |
| **Commutateur** maintenu 1 s | — | accordeur | accordeur |
| **PARA** tourner ou cliquer | QUICK | QUICK | QUICK |
| **PARA** maintenir | MENU | MENU | MENU |
| Bouton **Volume** | niveau de sortie (USB inchangé) | niveau de sortie | niveau de sortie |

Quand l'accordage abaissé est actif, le témoin est **bleu pâle**. L'accordeur coupe les sorties et le USB.

### 4. Réglages QUICK

Depuis l'écran d'accueil, tournez ou cliquez **PARA** :

- **Tournez** pour choisir un réglage, **cliquez** pour l'ajuster, **cliquez** de nouveau pour terminer.
- Retour à l'accueil après 4 s.
- Un effet désactivé affiche **(OFF)** en gris.

| Mode | Réglages QUICK |
|---|---|
| INTERFACE | Output, Dry mix |
| INT + PRE | Drop (st), Drive, Tone, Drive level (dB), Boost level (dB), Output (dB) |
| ACOUSTIC | EQ depth (%), Comp (dB), IR mix (%), Chorus speed (Hz), Chorus depth, Reverb mix (%) |

### 5. MENU

Maintenez **PARA** pour ouvrir le MENU (maintenez de nouveau pour sortir). Tournez pour choisir, cliquez pour ouvrir ou ajuster.

Mode · Output (dry mix, niveau) · Slots · Body IR · Learn · EQ · Comp · Chorus · Reverb · Drop · Foot switch · Tuner ·
Boost (ACOUSTIC) / PRE (INT + PRE) · About

Les changements du MENU sont sauvegardés automatiquement environ 2 s plus tard (un court accroc peut s'entendre en
ACOUSTIC pendant la sauvegarde). Les changements faits au commutateur ne sont jamais sauvegardés : aucun accroc.

### 6. Station ACOUSTIC

Chaîne : **DROP > EQ > COMP > encoches apprises > BODY IR > CHORUS > REVERB > BOOST > LEVEL**

- **Accordage abaissé :** de -1 à -5 demi-tons.
- **EQ :** coupe-bas, coupe-haut, boom, quack, air, encoche, profondeur d'EQ, phase.
- **COMP :** le compresseur acoustique de ZENITH (sans anticipation).
- **IR de caisse :** Classic DR, J45, J200C, Parlor A, et USER 1 à 3. Mélange d'IR de 0 à 100 %.
- **Réverbération :** Room, Stage, Hall.
- **5 mémoires :** MENU > Slots. Cliquez une mémoire pour la charger; **Save to n** demande avant de sauvegarder.
  L'accueil affiche **SLOT n**, avec **\*** si elle a été modifiée.

### 7. LEARN (ACOUSTIC)

Laissez la pédale ajuster l'égaliseur et le compresseur à votre guitare :

1. **MENU > Learn**, cliquez pour commencer.
2. Jouez normalement (accords, notes seules, doux et fort) pendant environ 35 s : 20 s pour l'EQ, puis 15 s pour le COMP.
   Seul le jeu compte, pas les silences.
3. Tournez pour lire les résultats. **Cliquez** pour les garder, **maintenez** pour les annuler.
   Si elle n'a pas assez entendu, elle affiche **PLAY LONGER** et ne change rien.

LEARN règle : coupe-bas / coupe-haut, boom, quack, air, jusqu'à 5 résonances, et le seuil, le ratio, l'attaque,
le relâchement, le gain de compensation et le contrôle du boom du compresseur. Sauvegardez ensuite la mémoire.

### 8. Vos propres IR de caisse (IR LOADER)

Requiert ZENITH GP5 0.3.6 ou plus récent, et **Chrome ou Edge** (Safari et Firefox ne peuvent pas communiquer avec la pédale).

1. Ouvrez l'[IR LOADER](https://stratumaudio.github.io/ir-loader/) et branchez la pédale en USB. Cliquez sur **Connect**.
2. Déposez n'importe quel WAV (toute fréquence ou longueur, mono ou stéréo). Il est converti à 48 kHz, 1024 échantillons,
   et ajusté au volume des caisses intégrées. Vérifiez sa réponse en fréquence.
3. Nommez-le (10 caractères max.), choisissez **USER 1, 2 ou 3**, cliquez sur **Send**.

Le son s'arrête un instant pendant l'écriture, puis la nouvelle IR entre en fondu. Sans redémarrage.
Une mémoire USER vide joue à plat (sans caisse), jamais en silence. Chaque mémoire peut être effacée depuis la page.

### 9. Accordeur

Maintenez le commutateur 1 s (touchez-le en INTERFACE). **MENU > Tuner** :

- **Styles :** Pedal, LED bars, LED arc, LED combo.
- **Teintes :** Spectrum, Direction, Amber, B/W, B/W inverted.
- **La4 :** de 430 à 450 Hz.

Témoin : vert juste, ambre proche, rouge loin (ou mauve, si vous le choisissez).

### 10. À propos

**MENU > About** affiche la version, la charge des deux puces (cliquez pour remettre les crêtes à zéro), les blocs de
liaison perdus et les crédits.

---

Design & development / Conception et développement : Michel Villeneuve, STRATUM AUDIO, 2026.
Built on / Basé sur [OpenGP5](https://github.com/OpenGP5/OpenGP5) (MIT) · Frost pitch shifter (MIT).
Independent firmware, not made or supported by Valeton. / Micrologiciel indépendant, ni fabriqué ni pris en charge par Valeton.
