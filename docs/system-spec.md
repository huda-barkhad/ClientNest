# Store inventory

Manage stock, compare products and reserve units at the current price.

## Acceptance scenario

Add eight linen totes at $32. Reserve one, then verify seven remain. The order keeps the price at reservation time.

## Permissions

An administrator provisions keys on the server. Viewers may list, filter and ask about their own workspace. Admins can also write records and request image drafts. The client cannot choose a tenant in an API request.

## Scope

Orders are reservations. Payment capture, shipping and customer checkout are outside this version.
