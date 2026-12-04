const config = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [
            2,
            'always',
            ['fix', 'feat', 'chore', 'docs', 'style', 'revert'],
        ],
    },
}

export default config
