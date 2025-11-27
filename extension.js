const vscode = require('vscode');

/**
 * Активация расширения PluginVsCode.
 * Регистрирует команду вставки C++ блоков if/for/while.
 */
function activate(context) {
  let disposable = vscode.commands.registerCommand(
    'pluginVsCode.insertBlock',
    async function () {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showErrorMessage('Нет открытого редактора.');
        return;
      }

      const kind = await vscode.window.showQuickPick(
        ['if', 'for (i)', 'while'],
        { placeHolder: 'Выберите тип блока C++' }
      );

      if (!kind) return;

      let snippetText = '';

      switch (kind) {
        case 'if':
          snippetText =
            `if (/* condition */) {
    /* TODO */
}`;
          break;
        case 'for (i)':
          snippetText =
            `for (int i = 0; i < /* n */; ++i) {
    /* TODO */
}`;
          break;
        case 'while':
          snippetText =
            `while (/* condition */) {
    /* TODO */
}`;
          break;
      }

      editor.insertSnippet(
        new vscode.SnippetString(snippetText),
        editor.selection.active
      );
    }
  );

  context.subscriptions.push(disposable);
}

/** Деактивация расширения PluginVsCode. */
function deactivate() { }

module.exports = { activate, deactivate };
