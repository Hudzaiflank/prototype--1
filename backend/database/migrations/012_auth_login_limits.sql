CREATE TABLE IF NOT EXISTS auth_login_limits (
	key_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL PRIMARY KEY,
	attempt_count INT UNSIGNED NOT NULL,
	window_started_at DATETIME NOT NULL,
	expires_at DATETIME NOT NULL,
	updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	INDEX idx_auth_login_limits_expiry (expires_at)
) ENGINE=InnoDB;
