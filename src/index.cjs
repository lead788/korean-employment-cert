'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestEmployment: { path: "/rest/req_employment", method: "POST" },
	getEmployment: { path: "/rest/get_employment", method: "POST" },
};

/** 재직·고용 이력 조회 요청 */
function requestEmployment(input, options) {
	return request(OPS.requestEmployment, input, options);
}

/** 재직·고용 이력 결과 조회 */
function getEmployment(input, options) {
	return request(OPS.getEmployment, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEmployment(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEmployment({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestEmployment: bind(requestEmployment),
		getEmployment: bind(getEmployment),
		waitForEmployment: function (id, options) { return waitForEmployment(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestEmployment;
module.exports.default = requestEmployment;
Object.assign(module.exports, { requestEmployment, getEmployment, waitForEmployment, createClient, ApickError });
