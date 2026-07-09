// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @title Escrow
/// @notice Two-party ERC-20 escrow with arbiter-based dispute resolution.
/// @dev Part of the EtherBranch smart-contract library.
contract Escrow {
    using SafeERC20 for IERC20;

    enum State {
        AwaitingFunding,
        Funded,
        Released,
        Refunded
    }

    IERC20 public immutable token;
    address public immutable payer;
    address public immutable payee;
    address public immutable arbiter;
    uint256 public amount;
    State public state;

    event Funded(uint256 amount);
    event Released(address indexed to, uint256 amount);
    event Refunded(address indexed to, uint256 amount);

    modifier only(address who) {
        require(msg.sender == who, "unauthorized");
        _;
    }

    constructor(IERC20 _token, address _payer, address _payee, address _arbiter) {
        token = _token;
        payer = _payer;
        payee = _payee;
        arbiter = _arbiter;
        state = State.AwaitingFunding;
    }

    /// @notice Fund the escrow by transferring `value` tokens from the payer.
    function fund(uint256 value) external only(payer) {
        require(state == State.AwaitingFunding, "already funded");
        amount = value;
        state = State.Funded;
        token.safeTransferFrom(payer, address(this), value);
        emit Funded(value);
    }

    /// @notice Release funds to the payee. Callable by the payer or arbiter.
    function release() external {
        require(msg.sender == payer || msg.sender == arbiter, "unauthorized");
        require(state == State.Funded, "not funded");
        state = State.Released;
        token.safeTransfer(payee, amount);
        emit Released(payee, amount);
    }

    /// @notice Refund funds to the payer. Callable by the payee or arbiter.
    function refund() external {
        require(msg.sender == payee || msg.sender == arbiter, "unauthorized");
        require(state == State.Funded, "not funded");
        state = State.Refunded;
        token.safeTransfer(payer, amount);
        emit Refunded(payer, amount);
    }
}
