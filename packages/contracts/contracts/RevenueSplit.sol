// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @title RevenueSplit
/// @notice Immutable splitter that forwards native ETH and ERC-20 tokens to a
///         fixed set of payees according to basis-point shares (summing to 10000).
/// @dev Part of the EtherBranch smart-contract library.
contract RevenueSplit {
    using SafeERC20 for IERC20;

    uint256 public constant TOTAL_BPS = 10_000;

    address[] public payees;
    mapping(address => uint256) public sharesBps;

    event PaymentReleased(address indexed to, uint256 amount);
    event ERC20Released(address indexed token, address indexed to, uint256 amount);

    error InvalidShares();
    error NoPayees();

    constructor(address[] memory _payees, uint256[] memory _shares) {
        if (_payees.length == 0 || _payees.length != _shares.length) revert NoPayees();
        uint256 total;
        for (uint256 i = 0; i < _payees.length; i++) {
            require(_payees[i] != address(0), "zero payee");
            require(_shares[i] > 0, "zero share");
            payees.push(_payees[i]);
            sharesBps[_payees[i]] = _shares[i];
            total += _shares[i];
        }
        if (total != TOTAL_BPS) revert InvalidShares();
    }

    /// @notice Distribute the full ETH balance held by this contract.
    function releaseETH() external {
        uint256 balance = address(this).balance;
        for (uint256 i = 0; i < payees.length; i++) {
            address payee = payees[i];
            uint256 amount = (balance * sharesBps[payee]) / TOTAL_BPS;
            (bool ok, ) = payee.call{value: amount}("");
            require(ok, "transfer failed");
            emit PaymentReleased(payee, amount);
        }
    }

    /// @notice Distribute the full balance of an ERC-20 token held by this contract.
    function releaseERC20(IERC20 token) external {
        uint256 balance = token.balanceOf(address(this));
        for (uint256 i = 0; i < payees.length; i++) {
            address payee = payees[i];
            uint256 amount = (balance * sharesBps[payee]) / TOTAL_BPS;
            token.safeTransfer(payee, amount);
            emit ERC20Released(address(token), payee, amount);
        }
    }

    receive() external payable {}
}
