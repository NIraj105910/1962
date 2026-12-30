(function () {
  var B = "/1962";
  var P = "_";
  var DYN = [{"page":"/evs/inventory/purchase-requests/[requestId]","shell":"/evs/inventory/purchase-requests/_/","names":["requestId"],"source":"^/evs/inventory/purchase-requests/([^/]+)/?$"},{"page":"/evs/inventory/purchase-orders/[orderId]","shell":"/evs/inventory/purchase-orders/_/","names":["orderId"],"source":"^/evs/inventory/purchase-orders/([^/]+)/?$"},{"page":"/evs/inventory/vouchers/[voucherId]","shell":"/evs/inventory/vouchers/_/","names":["voucherId"],"source":"^/evs/inventory/vouchers/([^/]+)/?$"},{"page":"/evs/inventory/indents/[indentId]","shell":"/evs/inventory/indents/_/","names":["indentId"],"source":"^/evs/inventory/indents/([^/]+)/?$"},{"page":"/evs/inventory/purchases/[billId]","shell":"/evs/inventory/purchases/_/","names":["billId"],"source":"^/evs/inventory/purchases/([^/]+)/?$"},{"page":"/m/crew/cases/[caseId]/treatment","shell":"/m/crew/cases/_/treatment/","names":["caseId"],"source":"^/m/crew/cases/([^/]+)/treatment/?$"},{"page":"/evs/fleet/requests/[requestId]","shell":"/evs/fleet/requests/_/","names":["requestId"],"source":"^/evs/fleet/requests/([^/]+)/?$"},{"page":"/evs/fleet/vehicles/[vehicleId]","shell":"/evs/fleet/vehicles/_/","names":["vehicleId"],"source":"^/evs/fleet/vehicles/([^/]+)/?$"},{"page":"/evs/inventory/audits/[auditId]","shell":"/evs/inventory/audits/_/","names":["auditId"],"source":"^/evs/inventory/audits/([^/]+)/?$"},{"page":"/evs/admin/masters/[masterKey]","shell":"/evs/admin/masters/_/","names":["masterKey"],"source":"^/evs/admin/masters/([^/]+)/?$"},{"page":"/evs/teleconsult/[sessionId]","shell":"/evs/teleconsult/_/","names":["sessionId"],"source":"^/evs/teleconsult/([^/]+)/?$"},{"page":"/m/crew/cases/[caseId]/close","shell":"/m/crew/cases/_/close/","names":["caseId"],"source":"^/m/crew/cases/([^/]+)/close/?$"},{"page":"/evs/inventory/grn/[grnId]","shell":"/evs/inventory/grn/_/","names":["grnId"],"source":"^/evs/inventory/grn/([^/]+)/?$"},{"page":"/m/farmer/cases/[caseId]","shell":"/m/farmer/cases/_/","names":["caseId"],"source":"^/m/farmer/cases/([^/]+)/?$"},{"page":"/evs/animals/[animalId]","shell":"/evs/animals/_/","names":["animalId"],"source":"^/evs/animals/([^/]+)/?$"},{"page":"/evs/farmers/[farmerId]","shell":"/evs/farmers/_/","names":["farmerId"],"source":"^/evs/farmers/([^/]+)/?$"},{"page":"/m/driver/trip/[caseId]","shell":"/m/driver/trip/_/","names":["caseId"],"source":"^/m/driver/trip/([^/]+)/?$"},{"page":"/m/crew/cases/[caseId]","shell":"/m/crew/cases/_/","names":["caseId"],"source":"^/m/crew/cases/([^/]+)/?$"},{"page":"/m/farmer/pay/[caseId]","shell":"/m/farmer/pay/_/","names":["caseId"],"source":"^/m/farmer/pay/([^/]+)/?$"},{"page":"/evs/cases/[caseId]","shell":"/evs/cases/_/","names":["caseId"],"source":"^/evs/cases/([^/]+)/?$"},{"page":"/f/[token]","shell":"/f/_/","names":["token"],"source":"^/f/([^/]+)/?$"},{"page":"/t/[token]","shell":"/t/_/","names":["token"],"source":"^/t/([^/]+)/?$"}];
  var STATIC = ["/404/","/demo/","/evs/admin/attendance/","/evs/admin/audit-log/","/evs/admin/employees/import/","/evs/admin/employees/","/evs/admin/integrations/","/evs/admin/masters/","/evs/admin/state-config/","/evs/advice/","/evs/animals/","/evs/calls/","/evs/cases/","/evs/cases/new/","/evs/command/alerts/","/evs/command/overview/","/evs/command/recordings/","/evs/command/setup/","/evs/command/vehicles/","/evs/dashboard/","/evs/dev/components/","/evs/dev/guard-check/","/evs/dev/kit-check/","/evs/doctor/cases/","/evs/doctor/","/evs/doctor/prescriptions/","/evs/fleet/fuel/","/evs/fleet/insurance/","/evs/fleet/off-road/","/evs/fleet/overview/","/evs/fleet/part-types/","/evs/fleet/reports/","/evs/fleet/requests/","/evs/fleet/service/","/evs/fleet/service-rules/","/evs/fleet/settings/","/evs/fleet/vehicles/","/evs/government/","/evs/grievances/","/evs/inventory/assets/","/evs/inventory/audits/","/evs/inventory/dispatch/","/evs/inventory/grn/","/evs/inventory/grn/new/","/evs/inventory/indents/","/evs/inventory/items/","/evs/inventory/medicine-list/","/evs/inventory/purchase-orders/","/evs/inventory/purchase-orders/new/","/evs/inventory/purchase-requests/","/evs/inventory/purchase-requests/new/","/evs/inventory/purchases/","/evs/inventory/purchases/new/","/evs/inventory/reports/","/evs/inventory/stock/import/","/evs/inventory/stock/","/evs/inventory/stores/","/evs/inventory/suppliers/","/evs/inventory/units/","/evs/inventory/vouchers/","/evs/inventory/vouchers/new/","/evs/map/","/evs/outreach/","/evs/payments/","/evs/reports/","/evs/teleconsult/","/evs/workspace/","/","/m/crew/","/m/crew/parts/","/m/crew/store/","/m/driver/","/m/driver/parts/","/m/farmer/animals/","/m/farmer/book/","/m/farmer/call/","/m/farmer/cases/","/m/farmer/consult/","/m/farmer/help/","/m/farmer/","/m/farmer/more/","/m/farmer/onboarding/","/m/farmer/subscription/","/m/login/","/m/_kit/","/sms/"];
  var isStatic = {};
  STATIC.forEach(function (s) { isStatic[s] = true; });
  function strip(p) { return B && p.indexOf(B) === 0 ? p.slice(B.length) || '/' : p; }
  function match(path) {
    var clean = path.replace(/\/?$/, '/');
    if (isStatic[clean]) return null;
    for (var i = 0; i < DYN.length; i++) {
      var m = new RegExp(DYN[i].source).exec(path);
      if (m) return { d: DYN[i], values: m.slice(1) };
    }
    return null;
  }
  // The four old fleet addresses (next.config.js redirects, not possible in a static export).
  function legacy(path, search) {
    var p = path.replace(/\/$/, '');
    if (p === '/evs/admin/vehicles') {
      var id = /[?&]vehicleId=(veh-[^&]*)/.exec(search || '');
      return id ? '/evs/fleet/vehicles/' + id[1] + '/' : '/evs/fleet/vehicles/';
    }
    if (p === '/evs/admin/fleet-uptime') return '/evs/fleet/off-road/';
    if (p === '/evs/fleet') return '/evs/fleet/overview/';
    return null;
  }
  var node = document.getElementById('__NEXT_DATA__');
  var data = node ? JSON.parse(node.textContent) : null;
  var loc = window.location;
  var path = strip(loc.pathname);

  if (data && data.page === '/404') {
    var target = legacy(path, loc.search);
    var real = target || path + loc.search;
    var hit = match(real.split('?')[0]);
    if (hit) {
      loc.replace(B + hit.d.shell + '?__p=' + encodeURIComponent(real) + loc.hash);
    } else if (target) {
      loc.replace(B + target + loc.hash);
    }
    return;
  }

  var asked = /[?&]__p=([^&]*)/.exec(loc.search);
  if (asked) {
    history.replaceState(null, '', B + decodeURIComponent(asked[1]) + loc.hash);
    path = strip(loc.pathname);
  }
  if (data && data.page.indexOf('[') > -1) {
    var found = match(path);
    if (found && found.d.page === data.page) {
      found.d.names.forEach(function (name, i) {
        data.query[name] = decodeURIComponent(found.values[i]);
      });
      node.textContent = JSON.stringify(data);
    }
  }

  // Page data of an address the export has no file for: answer with the placeholder's data.
  var realFetch = window.fetch;
  if (realFetch) {
    window.fetch = function (input, init) {
      if (typeof input === 'string') {
        var m = /^(.*\/_next\/data\/[^/]+)(\/.*?)\.json(\?.*)?$/.exec(input);
        if (m) {
          var hit2 = match(strip(m[2]) + '/');
          if (hit2) {
            var shellPath = hit2.d.shell.replace(/\/$/, '');
            input = m[1] + shellPath + '.json' + (m[3] || '');
          }
        }
      }
      return realFetch.call(this, input, init);
    };
  }
})();
