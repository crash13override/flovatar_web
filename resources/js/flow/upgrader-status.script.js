import * as fcl from "@onflow/fcl"
import * as t from "@onflow/types"

// Flobit Upgrader v2 state for one wallet: enabled flag, queue, this address's pending requests and the
// results of the given request ids (from this browser's history).
export async function upgraderStatusScript(address, requestIds) {
    return await fcl
        .query({
            cadence: `
import FlovatarComponentUpgrader from 0xFlovatar

access(all) fun main(address: Address, requestIds: [UInt64]): {String: AnyStruct} {
    let q = FlovatarComponentUpgrader.getQueueInfo()
    let results: {UInt64: FlovatarComponentUpgrader.RevealResult} = {}
    for id in requestIds {
        if let r = FlovatarComponentUpgrader.getRevealResult(requestId: id) {
            results[id] = r
        }
    }
    return {
        "enabled": q.enabled,
        "head": q.head,
        "nextId": q.nextId,
        "pendingTotal": q.pending,
        "maxPending": q.maxPendingPerAddress,
        "pending": FlovatarComponentUpgrader.getPendingRequests(address: address),
        "results": results,
        "height": getCurrentBlock().height
    }
}
`,
            args: (arg, t) => [
                arg(address, t.Address),
                arg(requestIds.map(id => '' + id), t.Array(t.UInt64))
            ]
        });
}
