"""Database users and permissions. Four disjoint practice form slices."""

Q = [
    # Form A
    ("A Cloud SQL user is registered individually for IAM database login. What must change to inherit group database privileges?",
     "Remove the individual IAM database user",
     ["Remove the individual from Cloud Identity", "Remove the group from the database", "Remove IAM login rights from the group"],
     "An individual IAM account registered on the instance cannot inherit database permissions through group authentication. Remove that individual registration before adding the principal to the group.",
     "F078 sqlauth (2026-12-29), Switching to group login, L41-44,54-59"),
    (
        "A Spanner role deletes a parent with interleaved children under ON DELETE CASCADE. Which minimum DELETE grants suffice?",
        "Parent table alone", ["Child table alone", "Parent and child tables", "All tables in the schema"],
        "The cascade removes dependent rows without checking for a separate child DELETE grant. The role gains no ongoing privilege over the child table.",
        "F085 spanperm (2026-12-17), Interleaved cascades, L30-31",
    ),
    # Form B
    (
        "Cloud SQL PostgreSQL enforces context-aware access. Which path supports IAM database login under this restriction?",
        "Direct SSL with an OAuth token", ["Direct SSL with an ID token", "Auth Proxy with an OAuth token", "Auth Proxy with an ID token"],
        "Context-aware access excludes Cloud SQL connectors for IAM database authentication. Use a direct encrypted connection and pass the access token as the password.",
        "F080 sqlauth (2026-12-29), Context-aware access, L64-76",
    ),
    (
        "A Spanner consumer has SELECT on a change stream. Which additional grant permits reading its records?",
        "EXECUTE on the associated function", ["SELECT on the associated function", "EXECUTE on the change stream", "SELECT on each tracked table"],
        "Spanner requires permission to invoke the function that reads the stream. A table grant cannot replace that function privilege.",
        "F087 spanperm (2026-12-17), Change stream access, L36-37",
    ),
    # Form C
    (
        "A new Cloud SQL IAM group member cannot access an IAM-enabled replica. Which first login creates the account?",
        "Member on the primary", ["Member on another replica", "Administrator on the primary", "Administrator on the replica"],
        "The member's first login on the primary creates account information that reaches the replica through replication. An administrator signing in does not establish the member's account.",
        "F079 sqlauth (2026-12-29), First replica login, L54-55,86-87",
    ),
    (
        "A Spanner role has table SELECT but cannot query a non-default schema. Which additional privilege enables access?",
        "USAGE on the schema", ["SELECT on the schema", "USAGE on the table", "EXECUTE on the table"],
        "A role needs USAGE on the containing schema alongside the object privilege. Granting table access alone leaves that separate check unsatisfied.",
        "F083 spanperm (2026-12-17), Privileges in non-default schemas, L25-29",
    ),
    # Form D
    (
        "A PostgreSQL pool needs fresh IAM sessions after token expiry. Which Cloud SQL setup handles renewal without application code?",
        "Auth Proxy in automatic IAM mode", ["Auth Proxy in manual IAM mode", "Direct SSL with a cached token", "Direct SSL with a cached password"],
        "Supported connectors can request fresh OAuth access tokens for new logins. Reusing the original access token fails after it expires.",
        "F081 sqlauth (2026-12-29), Token refresh, L64-73",
    ),
    (
        "A Spanner role may query a view but lacks base-table access. Which configuration allows that query?",
        "Definer rights and SELECT on the view", ["Invoker rights and SELECT on the view", "Definer rights and EXECUTE on the view", "Invoker rights and EXECUTE on the view"],
        "A definer's rights view needs the caller to hold SELECT on the view. An invoker's rights view also checks the caller's access to underlying data.",
        "F086 spanperm (2026-12-17), View security, L34-35",
    ),
]
