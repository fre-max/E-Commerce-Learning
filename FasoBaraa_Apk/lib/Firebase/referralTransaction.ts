import { FieldValue } from "firebase-admin/firestore";
import admin from "./fire-admin";

const REFERRAL_REWARD = 10;
const REFEREE_BONUS = 5;
const MAX_REFERRALS = 5;

/**
 * Processes the referral transaction securely using Firebase Admin.
 * Credits the referrer and the referee (new user).
 */
export async function processReferralTransaction(newUserId: string, referrerId: string) {
    const db = admin.firestore();

    // Self-referral check
    if (newUserId === referrerId) {
        console.warn("Self-referral attempt detected.");
        return { success: false, error: "Self-referral" };
    }

    const referrerRef = db.collection("users").doc(referrerId);
    const referrerAccountRef = referrerRef.collection("tokenAccount").doc("main");

    const newUserRef = db.collection("users").doc(newUserId);
    const newUserAccountRef = newUserRef.collection("tokenAccount").doc("main");

    try {
        await db.runTransaction(async (t) => {
            // 1. Get Referrer Data
            const referrerDoc = await t.get(referrerAccountRef);
            if (!referrerDoc.exists) {
                throw new Error("Referrer token account not found");
            }
            const referrerData = referrerDoc.data() || {};
            const currentReferrals = referrerData.referralCount || 0;

            // 2. Check Quota
            if (currentReferrals >= MAX_REFERRALS) {
                // Quota reached: No reward for referrer, but maybe we still link them?
                // For now, we update the link but don't give tokens to referrer.
                console.log(`Referrer ${referrerId} has reached max limit (${MAX_REFERRALS}).`);
                // We still give the referee their bonus? Yes, usually good UX.
                // But let's stay simple: Process link, create bonus for new user, skip reward for referrer.
            } else {
                // 3. Credit Referrer
                t.update(referrerAccountRef, {
                    balance: FieldValue.increment(REFERRAL_REWARD),
                    totalEarned: FieldValue.increment(REFERRAL_REWARD),
                    referralCount: FieldValue.increment(1),
                    lastUpdated: FieldValue.serverTimestamp()
                });

                // Log transaction for referrer
                const referrerTxRef = referrerRef.collection("tokenTransactions").doc();
                t.set(referrerTxRef, {
                    userId: referrerId,
                    type: "REFERRAL_REWARD",
                    amount: REFERRAL_REWARD,
                    balance: (referrerData.balance || 0) + REFERRAL_REWARD, // Approximate, mostly for log
                    reason: "Parrainage d'un nouvel utilisateur",
                    metadata: { refereeId: newUserId },
                    createdAt: FieldValue.serverTimestamp(),
                    status: "COMPLETED"
                });
            }

            // 4. Credit Referee (New User) - Bonus
            // Note: newUserAccount might have just been created by createTokenAccount.
            // We assume it exists or we set it with merge? 
            // createTokenAccount is called BEFORE this in route.ts, so it exists.
            t.update(newUserAccountRef, {
                balance: FieldValue.increment(REFEREE_BONUS),
                totalEarned: FieldValue.increment(REFEREE_BONUS),
                referredBy: referrerId,
                lastUpdated: FieldValue.serverTimestamp()
            });

            // Log transaction for referee
            const newUserTxRef = newUserRef.collection("tokenTransactions").doc();
            t.set(newUserTxRef, {
                userId: newUserId,
                type: "SIGNUP_BONUS_REFERRAL",
                amount: REFEREE_BONUS,
                balance: FieldValue.increment(REFEREE_BONUS), // Logic placeholder
                reason: "Bonus validation parrainage",
                metadata: { referrerId: referrerId },
                createdAt: FieldValue.serverTimestamp(),
                status: "COMPLETED"
            });

            // 5. Update New User Profile to link referrer (Optional but good for easy access)
            t.set(newUserRef, { referredBy: referrerId }, { merge: true });
        });

        console.log(`Referral processed successfully: ${referrerId} -> ${newUserId}`);
        return { success: true };

    } catch (error) {
        console.error("Referral transaction failed:", error);
        return { success: false, error: "Transaction failed" };
    }
}
