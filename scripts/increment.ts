import { network } from "hardhat";

const COUNTER_ADDRESS = "0x611B77Be5447954c3aeeDC720D6c670AD58E056c";

async function main() {
    const { viem } = await network.connect();

    const publicClient = await viem.getPublicClient();
    const [senderClient] = await viem.getWalletClients();

    const counter = await viem.getContractAt("Counter", COUNTER_ADDRESS);

    //read
    let count = await counter.read.x();
    console.log("current count:", count.toString());

    //write
    const txIncrement = await counter.write.inc();
    await publicClient.waitForTransactionReceipt({
        hash: txIncrement
    })
    console.log("Transaction receipt:", txIncrement);

    count = await counter.read.x();
    console.log("count after inc():", count.toString());


    const txIncrementBy = await counter.write.incBy([5n]);
    await publicClient.waitForTransactionReceipt({
        hash: txIncrementBy
    });
    console.log("Transaction receipt:", txIncrementBy);

    count = await counter.read.x();
    console.log("count after incBy(5):", count.toString());
}

main().catch((e) => {
    console.error("Error occurred in main:", e);
    process.exit(1);
});