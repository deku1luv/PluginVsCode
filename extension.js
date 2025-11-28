// Подключаем API VS Code для работы с расширением
const vscode = require('vscode');

/**
 * Активация расширения PluginVsCode.
 * Регистрирует команду вставки блоков if/for/while.
 */
function activate(context) {
  let disposable = vscode.commands.registerCommand(
    'pluginVsCode.insertBlock',
    /**
     * Обработчик команды вставки блока C++.
     * Показывает выбор конструкции и вставляет соответствующий шаблон.
     */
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

  // Регистрируем команду в контексте расширения
  context.subscriptions.push(disposable);
}

/** Деактивация расширения PluginVsCode. */
function deactivate() { }

// Экспорт точек входа для VS Code
module.exports = { activate, deactivate };