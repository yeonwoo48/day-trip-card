const art = (raw: string) => raw.replace(/^\n/, '').replace(/\n$/, '')

export const POTATO_BASE = art(String.raw`
  .------.
 /        \
|  -    -  |
|    __    |
 \        /
  '------'
`)

export const ROOM_WITH_POTATO = art(String.raw`
+----------------------------+
|          .------.        z |
|         /        \    z    |
|        |  -    -  |        |
|        |    __    |        |
|         \        /         |
|          '------'          |
+----------------------------+
`)

export const STANDING_POTATO = art(String.raw`
           .------.
          /        \   !
         |  O    O  |
         |    ()    |
          \        /
           '------'
            |    |
           _|    |_
+----------------------------+
`)

export const RUNNING_POTATO = art(String.raw`
          .------.
  ---    /        \
 ----   |  ^    ^  |
  ---   |    \/    |
         \        /
          '------'
            /  \
          _/    \_
`)

export const BIG_GAJA = art(String.raw`
 #####  #      #######  #
     #  #         #     #
     #  ###      # #    ###
    #   #       #   #   #
   #    #      #     #  #
`)

export const BATCHIM_MIEUM = art(String.raw`
  #######
  #     #
  #######
`)

export type Face = 'lying' | 'awake' | 'curious' | 'excited' | 'dizzy' | 'doomed'

const FACES: Record<Face, { eyes: [string, string]; mouth: string }> = {
  lying: { eyes: ['-', '-'], mouth: '__' },
  awake: { eyes: ['o', 'o'], mouth: '__' },
  curious: { eyes: ['o', 'O'], mouth: '~~' },
  excited: { eyes: ['O', 'O'], mouth: '()' },
  dizzy: { eyes: ['@', '@'], mouth: 'oo' },
  doomed: { eyes: ['T', 'T'], mouth: '/\\' },
}

function applyFace(lines: string[], face: Face, eyeRow: number, mouthRow: number) {
  const { eyes, mouth } = FACES[face]
  lines[eyeRow] = lines[eyeRow].replace('-    -', `${eyes[0]}    ${eyes[1]}`)
  lines[mouthRow] = lines[mouthRow].replace('__', mouth)
  return lines
}

export function potato(face: Face) {
  return applyFace(POTATO_BASE.split('\n'), face, 2, 3).join('\n')
}

function setChar(line: string, index: number, char: string) {
  return line.slice(0, index) + char + line.slice(index + 1)
}

export function roomForCount(count: number) {
  if (count >= 3) return STANDING_POTATO
  if (count <= 0) return ROOM_WITH_POTATO

  const lines = applyFace(ROOM_WITH_POTATO.split('\n'), count === 1 ? 'awake' : 'curious', 3, 4)
  lines[0] = ' '.repeat(lines[0].length)
  lines[1] = lines[1].replace(/z/g, ' ')
  lines[2] = lines[2].replace(/z/g, ' ')

  if (count === 2) {
    for (let row = 1; row <= 6; row++) {
      lines[row] = setChar(lines[row], lines[row].length - 1, ' ')
    }
    lines[3] = setChar(lines[3], 22, '?')
  }

  return lines.join('\n')
}
