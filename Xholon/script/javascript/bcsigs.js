/**
 * Ken Webb
 * November 22, 2021
 * bcsigs.js
 * I am using these in module mPhotonHarvester.xml
 */

// Xholon BroadcastService - see service/broadcast/IBroadcastService.java
// REQUESTS
const SIG_ADD_BROADCAST_RECEIVER_REQ    = -3898; // Add a Xholon node to a list of broadcast receivers.
const SIG_DELETE_BROADCAST_RECEIVER_REQ = -3897; // Delete a Xholon node from a list of broadcast receivers.
const SIG_BROADCAST_REQ                 = -3896; // Send a regular async message to each node in a list of broadcast receivers.
const SIG_BROADCAST_SYNC_REQ            = -3895; // Send a sync message to each node in a list of broadcast receivers.
const SIG_BROADCAST_SYSTEM_REQ          = -3894; // Send a system message to each node in a list of broadcast receivers.
const SIG_BROADCAST_TO_CHILDREN_REQ     = -3893; // Send a regular async message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
const SIG_BROADCAST_TO_CHILDREN_SYNC_REQ   = -3892; // Send a sync message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
const SIG_BROADCAST_TO_CHILDREN_SYSTEM_REQ = -3891; // Send a system message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
// RESPONSES
const SIG_BROADCAST_RESP = -3797; // A generic response to a request to do something.

// another way to express these signals
// ------------------------------------

// Xholon BroadcastService - see service/broadcast/IBroadcastService.java
// REQUESTS
$wnd.xh.bcsig = {
SIG_ADD_BROADCAST_RECEIVER_REQ    : -3898, // Add a Xholon node to a list of broadcast receivers.
SIG_DELETE_BROADCAST_RECEIVER_REQ : -3897, // Delete a Xholon node from a list of broadcast receivers.
SIG_BROADCAST_REQ                 : -3896, // Send a regular async message to each node in a list of broadcast receivers.
SIG_BROADCAST_SYNC_REQ            : -3895, // Send a sync message to each node in a list of broadcast receivers.
SIG_BROADCAST_SYSTEM_REQ          : -3894, // Send a system message to each node in a list of broadcast receivers.
SIG_BROADCAST_TO_CHILDREN_REQ     : -3893, // Send a regular async message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
SIG_BROADCAST_TO_CHILDREN_SYNC_REQ   : -3892, // Send a sync message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
SIG_BROADCAST_TO_CHILDREN_SYSTEM_REQ : -3891, // Send a system message to each child of each node in a list of broadcast receivers, but NOT to the broadcast receiver itself.
// RESPONSES
SIG_BROADCAST_RESP : -3797 // A generic response to a request to do something.
}

