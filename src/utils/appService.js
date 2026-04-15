const NETWORK_DELAY = 450;

function simulateResponse(payload, delay = NETWORK_DELAY) {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), delay);
  });
}

export function loginUser({ nationalId, walletAddress, role }, users) {
  const user = users.find(
    (entry) =>
      entry.nationalId === nationalId.trim() &&
      entry.walletAddress === walletAddress.trim() &&
      entry.role === role
  );

  if (!user) {
    return new Promise((_, reject) => {
      window.setTimeout(() => {
        reject(
          new Error(
            "No account matched those credentials. Connect the backend auth endpoint or register a user first."
          )
        );
      }, NETWORK_DELAY);
    });
  }

  return simulateResponse(user);
}

export function registerUser(formData, users) {
  const nationalIdExists = users.some(
    (entry) => entry.nationalId === formData.nationalId.trim()
  );

  if (nationalIdExists) {
    return new Promise((_, reject) => {
      window.setTimeout(() => {
        reject(new Error("A user with that National ID already exists."));
      }, NETWORK_DELAY);
    });
  }

  const newUser = {
    ...formData,
    id: `${formData.role}-${Date.now()}`,
    nationalId: formData.nationalId.trim(),
    phoneNumber: formData.phoneNumber.trim(),
    walletAddress: formData.walletAddress.trim()
  };

  return simulateResponse(newUser);
}

export function lockDeposit({ tenantId, landlordId, amount }) {
  return simulateResponse(
    {
      id: `txn-${Date.now()}`,
      tenantId,
      landlordId,
      amount: Number(amount),
      status: "locked",
      date: new Date().toISOString(),
      reference: `KV-LOC-${Math.floor(Math.random() * 10000)}`
    },
    700
  );
}

export function requestDepositRelease(transactionId) {
  return simulateResponse(
    {
      id: transactionId,
      status: "pending"
    },
    600
  );
}

export function resolveDepositRelease(transactionId, approved) {
  return simulateResponse(
    {
      id: transactionId,
      status: approved ? "released" : "rejected"
    },
    650
  );
}
