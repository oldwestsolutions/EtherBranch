// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @title SubscriptionBilling
/// @notice Recurring ERC-20 (e.g. USDC) billing with on-chain plans.
/// @dev Charges are pull-based: subscribers approve this contract, and the
///      merchant (or a keeper) triggers charges once each interval elapses.
contract SubscriptionBilling {
    using SafeERC20 for IERC20;

    IERC20 public immutable token;
    address public immutable merchant;

    struct Plan {
        uint256 amount;
        uint256 interval; // seconds
        bool active;
    }

    struct Subscription {
        bytes32 planId;
        uint256 lastChargedAt;
        bool active;
    }

    mapping(bytes32 => Plan) public plans;
    mapping(address => Subscription) public subscriptions;

    event PlanCreated(bytes32 indexed planId, uint256 amount, uint256 interval);
    event Subscribed(address indexed subscriber, bytes32 indexed planId);
    event Charged(address indexed subscriber, uint256 amount);
    event Canceled(address indexed subscriber);

    modifier onlyMerchant() {
        require(msg.sender == merchant, "unauthorized");
        _;
    }

    constructor(IERC20 _token, address _merchant) {
        token = _token;
        merchant = _merchant;
    }

    function createPlan(bytes32 planId, uint256 amount, uint256 interval) external onlyMerchant {
        require(interval > 0 && amount > 0, "invalid plan");
        plans[planId] = Plan({amount: amount, interval: interval, active: true});
        emit PlanCreated(planId, amount, interval);
    }

    function subscribe(bytes32 planId) external {
        require(plans[planId].active, "inactive plan");
        subscriptions[msg.sender] = Subscription({
            planId: planId,
            lastChargedAt: 0,
            active: true
        });
        emit Subscribed(msg.sender, planId);
    }

    /// @notice Charge a subscriber if their interval has elapsed.
    function charge(address subscriber) external {
        Subscription storage sub = subscriptions[subscriber];
        require(sub.active, "not subscribed");
        Plan memory plan = plans[sub.planId];
        require(block.timestamp >= sub.lastChargedAt + plan.interval, "too soon");
        sub.lastChargedAt = block.timestamp;
        token.safeTransferFrom(subscriber, merchant, plan.amount);
        emit Charged(subscriber, plan.amount);
    }

    function cancel() external {
        subscriptions[msg.sender].active = false;
        emit Canceled(msg.sender);
    }
}
