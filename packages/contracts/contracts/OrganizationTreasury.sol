// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @title OrganizationTreasury
/// @notice Minimal M-of-N multisig treasury for organizations, with audit events.
/// @dev Owners propose and confirm transfers; execution requires `threshold`
///      confirmations. Part of the EtherBranch smart-contract library.
contract OrganizationTreasury {
    using SafeERC20 for IERC20;

    address[] public owners;
    mapping(address => bool) public isOwner;
    uint256 public threshold;

    struct Transfer {
        address token; // address(0) => native ETH
        address to;
        uint256 amount;
        uint256 confirmations;
        bool executed;
    }

    Transfer[] public transfers;
    mapping(uint256 => mapping(address => bool)) public confirmed;

    event TransferProposed(uint256 indexed id, address token, address to, uint256 amount);
    event TransferConfirmed(uint256 indexed id, address owner);
    event TransferExecuted(uint256 indexed id);

    modifier onlyOwner() {
        require(isOwner[msg.sender], "not owner");
        _;
    }

    constructor(address[] memory _owners, uint256 _threshold) {
        require(_owners.length > 0 && _threshold > 0 && _threshold <= _owners.length, "bad config");
        for (uint256 i = 0; i < _owners.length; i++) {
            address owner = _owners[i];
            require(owner != address(0) && !isOwner[owner], "invalid owner");
            isOwner[owner] = true;
            owners.push(owner);
        }
        threshold = _threshold;
    }

    function propose(address token, address to, uint256 amount) external onlyOwner returns (uint256 id) {
        transfers.push(Transfer({token: token, to: to, amount: amount, confirmations: 0, executed: false}));
        id = transfers.length - 1;
        emit TransferProposed(id, token, to, amount);
    }

    function confirm(uint256 id) external onlyOwner {
        require(!confirmed[id][msg.sender], "already confirmed");
        confirmed[id][msg.sender] = true;
        transfers[id].confirmations += 1;
        emit TransferConfirmed(id, msg.sender);
        if (transfers[id].confirmations >= threshold) {
            _execute(id);
        }
    }

    function _execute(uint256 id) internal {
        Transfer storage t = transfers[id];
        require(!t.executed, "executed");
        t.executed = true;
        if (t.token == address(0)) {
            (bool ok, ) = t.to.call{value: t.amount}("");
            require(ok, "eth transfer failed");
        } else {
            IERC20(t.token).safeTransfer(t.to, t.amount);
        }
        emit TransferExecuted(id);
    }

    receive() external payable {}
}
