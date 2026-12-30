// 결정 화면의 큰 글자. 감자에서 ㅁ이 떨어지면 가자가 된다.
const art = (raw: string) => raw.replace(/^\n/, '').replace(/\n$/, '')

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
