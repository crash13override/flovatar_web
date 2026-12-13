import FlovatarComponentUpgrader from 0xFLOVATAR

// Flobit Upgrader v2: resolve up to `max` pending upgrades, oldest first. Anyone may send it; each new Flobit goes
// to its requester's Inbox (the revealer gets nothing and cannot change any outcome).
transaction(max: Int) {
    prepare(signer: &Account) {}

    execute {
        FlovatarComponentUpgrader.revealUpgrades(max: max)
    }
}
