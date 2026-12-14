import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Flobit Upgrader v2, step 2/2: resolve the pending upgrades in commit order (oldest first, up to 5).
// Anyone can send it; every new Flobit goes to its requester's Inbox.
export async function upgradeFlobitsRevealTx(max = 5) {

    return await fcl
        .mutate({
            cadence: `
import FlovatarComponentUpgrader from 0xFlovatar

transaction(max: Int) {
    prepare(signer: &Account) {}

    execute {
        FlovatarComponentUpgrader.revealUpgrades(max: max)
    }
}
`,
            args: (arg, t) => [
                arg('' + max, t.Int)
            ],
            limit: 7500
        });

}
