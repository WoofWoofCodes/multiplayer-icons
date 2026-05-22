namespace controller {
    
    //% shim=multiplayer::postIcon
    declare function postIcon(type: number, slot: number, im: Image): void;

    export enum PlayerIcons {
        //% block="1"
        One = 1,
        //% block="2"
        Two,
        //% block="3"
        Three,
        //% block="4"
        Four
    }

    export enum Emojis {
        //% block="1"
        One = 1,
        //% block="2"
        Two,
        //% block="3"
        Three,
        //% block="4"
        Four,
        //% block="5"
        Five,
        //% block="6"
        Six
    }

    /**
     * Changes the icon of the selected player to a custom image. Image width x height must be less than or equal to 64 x 64.
     */
    //% block="change player $player icon to $im"
    //% blockid=custom_multi_player
    //% im.shadow=screen_image_picker
    export function changePlayerIcon(player: PlayerIcons, im: Image): void {
        if (im.width * im.height > 64 ** 2) {
            control.fail("Player icon is too big!")
        }
        postIcon(0, player, im)
    }

    /**
     * Changes the icon of the selected emoji to a custom image. Image width x height must be less than or equal to 64 x 64.
     */
    //% block="change emoji $emoji to $im"
    //% blockid=custom_multi_emoji
    //% im.shadow=screen_image_picker
    export function changeEmoji(emoji: Emojis, im: Image): void {
        if (im.width * im.height > 64 ** 2) {
            control.fail("Emoji icon is too big!")
        }
        postIcon(1, emoji, im)
    }
}
